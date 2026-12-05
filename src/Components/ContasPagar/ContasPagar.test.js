import React from 'react';
import { render, screen, fireEvent, waitFor, within } from '@testing-library/react';
import { MemoryRouter } from 'react-router-dom';
import Swal from 'sweetalert2';
import { UserContex } from '../../Context/UserContex.js';
import ContasPagar from './index.js';
import {
    saldoAberto, valorFinalBaixa, podeBaixar, podeEditar, temPagamento, estaVencida, periodoExercicioToApi, categoriaLabel,
} from './constants.js';
import { validate, toPayload } from './FormContasPagar/index.js';
import { makeValidate } from './Baixar/index.js';
import ReciboDocumento from './Recibo/ReciboDocumento.js';
import { renderDocumentHtml } from '../Documento/index.js';

jest.mock('sweetalert2', () => ({
    __esModule: true,
    default: { fire: jest.fn(() => Promise.resolve({ isConfirmed: true })) },
}));

const VENCIDA = {
    id: 5,
    name: 'Fornecedor Alfa',
    name_filial: 'Matriz',
    descricao: 'Aluguel de dezembro',
    categoria: 'aluguel',
    status: 'aberto',
    vrLiquido: '100.000',
    vrPago: '0.000',
    vrAberto: '100.000',
    dtVencimento: '2020-01-10',
};

const PAGA_PARCIAL = {
    id: 6,
    name: 'Fornecedor Beta',
    name_filial: 'Matriz',
    descricao: 'Compra de insumos',
    categoria: 'materiais',
    status: 'aberto',
    vrLiquido: '300.000',
    vrPago: '100.000',
    vrAberto: '200.000',
    dtVencimento: '2999-01-10',
};

const paginated = (rows) => ({
    success: true,
    data: {
        data: {
            current_page: 1, last_page: 1, to: rows.length, total: rows.length, data: rows,
            first_page_url: 'http://api/x?page=1', last_page_url: 'http://api/x?page=1', next_page_url: null, prev_page_url: null,
        },
    },
});

const respond = (status, body) => Promise.resolve({
    ok: status >= 200 && status < 300,
    status,
    statusText: '',
    text: () => Promise.resolve(body === undefined ? '' : JSON.stringify(body)),
});

/** Simula a API: (method, url) -> [status, body] */
const mockApi = (overrides = {}) => {
    global.fetch = jest.fn((url, options = {}) => {
        const key = `${options.method} ${url.replace(/^https?:\/\/[^/]+/, '')}`;
        const handler = Object.entries(overrides).find(([pattern]) => key.includes(pattern));
        if (handler) return respond(...handler[1]);

        if (key.includes('/api/pagar/json')) return respond(200, paginated([VENCIDA, PAGA_PARCIAL]));
        if (key.includes('/api/pagar/info/5')) return respond(200, { success: true, data: { ...VENCIDA, vrAberto: undefined, pessoa: { name: 'Fornecedor Alfa' } } });
        if (key.includes('/api/pagar/item/json')) {
            return respond(200, { success: true, data: [{ id: 51, conta_pagar_id: 5, status: 'pago', vrPago: '107.000', dtBaixa: '2026-12-05 10:00:00', forma_pagamento: { name: 'Pix' } }] });
        }
        if (key.includes('/api/caixa/json')) return respond(200, paginated([{ id: 3, name: 'Caixa principal', status_bloqueio: 'liberado' }]));
        if (key.includes('/api/forma_pagamento/json')) return respond(200, paginated([{ id: 1, name: 'Boleto' }, { id: 4, name: 'Pix' }]));
        if (key.includes('/api/forma_pagamento/info/1')) {
            return respond(200, { success: true, data: { id: 1, name: 'Boleto', plano_pagamento: [{ id: 2, name: 'Boleto 3x', qtdParcelas: 3 }], operador_financeiro: [] } });
        }
        if (key.includes('/api/forma_pagamento/info/4')) return respond(200, { success: true, data: { id: 4, name: 'Pix', plano_pagamento: [], operador_financeiro: [] } });

        return respond(404, { message: 'not mocked: ' + key });
    });
};

const renderPage = () => render(
    <MemoryRouter>
        <UserContex.Provider value={{ getToken: () => 'token', dataUser: { type: 'internal' } }}>
            <ContasPagar />
        </UserContex.Provider>
    </MemoryRouter>
);

const calls = (pattern) => global.fetch.mock.calls.filter(([url, options]) => `${options.method} ${url}`.includes(pattern));

beforeEach(() => {
    Swal.fire.mockClear();
});

describe('regras de contas a pagar (constants)', () => {
    test('saldo em aberto usa vrAberto da listagem ou calcula pelo registro', () => {
        expect(saldoAberto({ vrAberto: '40.005' })).toBe(40.01);
        expect(saldoAberto({ vrLiquido: '100', vrPago: '30', vrDevolvido: '5' })).toBe(65);
    });

    test('valor final do pagamento soma juros, multa e acréscimo e subtrai o desconto', () => {
        expect(valorFinalBaixa({ vr_pago: '100', vr_juros: '2,5', vr_multa: '2', vr_acrescimo: '', vr_desconto: '0.5' })).toBe(104);
    });

    test('pagamento, edição e exclusão seguem a situação e os pagamentos já feitos', () => {
        expect(podeBaixar(VENCIDA)).toBe(true);
        expect(podeBaixar({ ...VENCIDA, status: 'pago', vrAberto: 0 })).toBe(false);
        expect(podeEditar(VENCIDA)).toBe(true);
        expect(podeEditar(PAGA_PARCIAL)).toBe(false);
        expect(temPagamento(PAGA_PARCIAL)).toBe(true);
    });

    test('vencida somente quando aberta e com vencimento anterior a hoje', () => {
        const hoje = new Date(2026, 11, 5);
        expect(estaVencida({ status: 'aberto', dtVencimento: '2026-12-04' }, hoje)).toBe(true);
        expect(estaVencida({ status: 'aberto', dtVencimento: '2026-12-05' }, hoje)).toBe(false);
        expect(estaVencida({ status: 'pago', dtVencimento: '2026-12-01' }, hoje)).toBe(false);
    });

    test('período é convertido para o filtro dt_exercicio da API', () => {
        expect(periodoExercicioToApi({ dt_inicio: '2026-12-01', dt_fim: '', tp_periodo: 'vencimento', status: 'aberto' }))
            .toEqual({ status: 'aberto', dt_exercicio: '2026-12-01,2999-12-31', tp_exercicio: 'vencimento' });
        expect(periodoExercicioToApi({ dt_inicio: '', dt_fim: '', tp_periodo: 'criacao' })).toEqual({});
    });

    test('rótulo da categoria', () => {
        expect(categoriaLabel('folha_pagamento')).toBe('Folha de pagamento');
        expect(categoriaLabel('desconhecida')).toBe('desconhecida');
    });
});

describe('formulários (validação e payload)', () => {
    const valido = {
        pessoa_id: 1, filial_id: 1, categoria: 'aluguel', vrLiquido: '1500.5', dtVencimento: '2026-12-10', documento: '',
        forma_pagamento_id: 1, plano_pagamento_id: 2, operador_financeiro_id: '', descricao: '  Aluguel  ', pagar_agora: 'no', caixa_id: '',
    };

    test('lançamento exige caixa somente quando for pago na hora', () => {
        expect(validate(valido)).toEqual({});
        expect(validate({ ...valido, pagar_agora: 'yes' })).toEqual({ caixa_id: expect.any(String) });
        expect(validate({ ...valido, vrLiquido: '0', descricao: 'a', categoria: '' }))
            .toEqual({ vrLiquido: expect.any(String), descricao: expect.any(String), categoria: 'Obrigatório' });
    });

    test('payload do lançamento envia valor bruto = líquido, vencimento original e o caixa quando pago na hora', () => {
        const payload = toPayload({ ...valido, pagar_agora: 'yes', caixa_id: 3 });

        expect(payload).toEqual(expect.objectContaining({
            vrLiquido: 1500.5, vrBruto: 1500.5, descricao: 'Aluguel', dtVencimentoOriginal: '2026-12-10', caixa_id: 3,
        }));
        expect(payload).not.toHaveProperty('pagar_agora');
        expect(payload).not.toHaveProperty('documento');

        // Na edição não há vencimento original nem pagamento imediato.
        const update = toPayload({ ...valido, pagar_agora: 'yes', caixa_id: 3 }, 5);
        expect(update).not.toHaveProperty('dtVencimentoOriginal');
        expect(update).not.toHaveProperty('caixa_id');
    });

    test('pagamento não aceita valor acima do saldo nem desconto que zere o valor', () => {
        const validar = makeValidate(100);
        const base = { caixa_id: 3, ds_observacao: 'Pago no banco', vr_pago: 100, vr_juros: '', vr_multa: '', vr_acrescimo: '', vr_desconto: '' };

        expect(validar(base)).toEqual({});
        expect(validar({ ...base, vr_pago: 150 })).toEqual({ vr_pago: expect.stringContaining('Máximo') });
        expect(validar({ ...base, vr_desconto: 100 })).toEqual({ vr_desconto: expect.any(String) });
        expect(validar({ ...base, caixa_id: '', ds_observacao: '' })).toEqual({ caixa_id: 'Obrigatório', ds_observacao: expect.any(String) });
    });
});

test('lista destaca a conta vencida e oferece apenas as ações permitidas', async () => {
    mockApi();
    renderPage();

    expect(await screen.findAllByText('Vencida')).not.toHaveLength(0);
    expect(calls('/api/pagar/json')).toHaveLength(1);

    // Conta com pagamento parcial: pode pagar o restante, mas não editar nem excluir.
    fireEvent.click((await screen.findAllByText('Compra de insumos'))[0]);
    expect(await screen.findByText('Pagar (baixar)')).toBeTruthy();
    expect(screen.getByText('Pagamentos (estornar)')).toBeTruthy();
    expect(screen.getByText('Recibo de pagamento')).toBeTruthy();
    expect(screen.queryByText('Editar')).toBeNull();
    expect(screen.queryByText('Excluir')).toBeNull();
});

test('paga a conta pelo caixa escolhido enviando o valor final', async () => {
    mockApi({ 'POST /api/pagar/baixar/5': [200, { success: true, data: { ...VENCIDA, status: 'pago' } }] });
    renderPage();

    fireEvent.click((await screen.findAllByText('Aluguel de dezembro'))[0]);
    fireEvent.click(await screen.findByText('Pagar (baixar)'));

    const dialog = await screen.findByRole('dialog');
    expect(await within(dialog).findByText(/Conta vencida/)).toBeTruthy();
    await within(dialog).findByText('Caixa principal');

    const change = (label, value) => fireEvent.change(within(dialog).getByLabelText(label), { target: { value } });
    change(/^Caixa de saída/, '3');
    change(/^Juros/, '5');
    change(/^Multa/, '2');
    change(/^Observação/, 'Pago com atraso');

    fireEvent.click(within(dialog).getByText('Salvar'));

    await waitFor(() => expect(calls('/api/pagar/baixar/5')).toHaveLength(1));
    const [, options] = calls('/api/pagar/baixar/5')[0];
    expect(JSON.parse(options.body)).toEqual(expect.objectContaining({
        caixa_id: '3', vr_pago: 100, vr_juros: 5, vr_multa: 2, vr_final: 107, ds_observacao: 'Pago com atraso',
    }));

    await waitFor(() => expect(Swal.fire).toHaveBeenCalledWith(expect.objectContaining({ icon: 'success', text: 'Pagamento registrado com sucesso' })));
    await waitFor(() => expect(calls('/api/pagar/json')).toHaveLength(2));

    // Em seguida abre o recibo para o beneficiário assinar.
    expect(await screen.findByText(/Recibo de pagamento · conta a pagar nº 5/)).toBeTruthy();
    await waitFor(() => expect(calls('/api/pagar/item/json')).toHaveLength(1));
    await waitFor(() => expect(document.querySelector('iframe[title^="Recibo de pagamento"]')).toBeTruthy());
    expect(document.querySelector('iframe[title^="Recibo de pagamento"]').getAttribute('srcdoc')).toContain('Fornecedor Alfa');
});

test('recibo do contas a pagar: beneficiário recebe da clínica e assina', () => {
    const conta = {
        id: 5,
        descricao: 'Aluguel de dezembro',
        categoria: 'aluguel',
        vrLiquido: '300.000',
        vrPago: '100.000',
        dtVencimento: '2026-12-10',
        pessoa: { name: 'Fornecedor Alfa', documento: '12345678000190' },
        filial: { pessoa: { name: 'Clínica Matriz', documento: '11222333000181' } },
    };
    const pagamentos = [{ id: 51, status: 'pago', vrPago: '100.000', dtBaixa: '2026-12-05', forma_pagamento: { name: 'Pix' } }];

    const html = renderDocumentHtml(<ReciboDocumento conta={conta} pagamentos={pagamentos} />);

    expect(html).toContain('Fornecedor Alfa');
    expect(html).toContain('12.345.678/0001-90');
    expect(html).toMatch(/declara que recebeu de <strong>Clínica Matriz<\/strong>/);
    expect(html).toContain('cem reais');
    expect(html).toContain('Aluguel de dezembro (conta a pagar nº 5, Aluguel)');
    expect(html).toContain('Saldo em aberto');
    expect(html).toContain('Nome legível de quem assinou');
});

test('exclui conta sem pagamentos com DELETE e mostra o erro de regra da API', async () => {
    mockApi({ 'DELETE /api/pagar/destroy/5': [400, { success: false, message: 'Conta a pagar com pagamentos não pode ser excluída.' }] });
    renderPage();

    fireEvent.click((await screen.findAllByText('Aluguel de dezembro'))[0]);
    fireEvent.click(await screen.findByText('Excluir'));
    fireEvent.click(await screen.findByText('Confirmar exclusão'));

    await waitFor(() => expect(calls('/api/pagar/destroy/5')).toHaveLength(1));
    expect(calls('/api/pagar/destroy/5')[0][1].method).toBe('DELETE');
    await waitFor(() => expect(Swal.fire).toHaveBeenCalledWith(expect.objectContaining({ icon: 'error' })));
    expect(calls('/api/pagar/json')).toHaveLength(1);
});

test('cadastro valida os campos obrigatórios no front antes de chamar a API', async () => {
    mockApi();
    renderPage();
    await screen.findAllByText('Aluguel de dezembro');

    fireEvent.click(screen.getAllByText('Conta a pagar')[0]);
    const dialog = await screen.findByRole('dialog');

    fireEvent.click(within(dialog).getByText('Salvar'));
    expect((await within(dialog).findAllByText('Obrigatório')).length).toBeGreaterThan(0);
    expect(calls('/api/pagar/store')).toHaveLength(0);

    // "Pagar agora" exibe o caixa de saída.
    fireEvent.change(within(dialog).getByLabelText(/^Pagar agora/), { target: { value: 'yes' } });
    expect(await within(dialog).findByLabelText(/^Caixa/)).toBeTruthy();
});

test('plano de pagamento lista os planos da forma, mostra a prévia das parcelas e avisa quando não há plano', async () => {
    mockApi();
    renderPage();
    await screen.findAllByText('Aluguel de dezembro');

    fireEvent.click(screen.getAllByText('Conta a pagar')[0]);
    const dialog = await screen.findByRole('dialog');
    await within(dialog).findByText('Boleto');

    // Valor com máscara monetária
    const valor = within(dialog).getByLabelText(/^Valor total/);
    fireEvent.change(valor, { target: { value: '300' } });
    expect(valor.value).toBe('R$ 300,00');

    fireEvent.change(within(dialog).getByLabelText(/^Forma de pagamento/), { target: { value: '1' } });
    expect(await within(dialog).findByText('Boleto 3x')).toBeTruthy();
    fireEvent.change(within(dialog).getByLabelText(/^Plano de pagamento/), { target: { value: '2' } });
    expect(await within(dialog).findByText(/Serão geradas 3 contas/)).toBeTruthy();

    fireEvent.change(within(dialog).getByLabelText(/^Forma de pagamento/), { target: { value: '4' } });
    expect(await within(dialog).findByText('Nenhum plano vinculado')).toBeTruthy();
    expect(within(dialog).getByText(/Vincule um plano a esta forma/)).toBeTruthy();
    expect(within(dialog).getByLabelText(/^Plano de pagamento/).disabled).toBe(true);
});
