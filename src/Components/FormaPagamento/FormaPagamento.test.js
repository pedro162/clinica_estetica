import React from 'react';
import { render, screen, fireEvent, waitFor, within } from '@testing-library/react';
import { MemoryRouter } from 'react-router-dom';
import Swal from 'sweetalert2';
import { UserContex } from '../../Context/UserContex.js';
import FormaPagamento from './index.js';

jest.mock('sweetalert2', () => ({
    __esModule: true,
    default: { fire: jest.fn(() => Promise.resolve({ isConfirmed: true })) },
}));

const REGISTRO = {
    id: 7,
    name: 'Cartão Visa',
    cdCobrancaTipo: 'VISA',
    tipo: 'cartao_credito',
    tpPagamento: 'a prazo',
    hasEntrada: 'no',
    active: 'yes',
    created_at: '2026-01-02 10:00:00',
    plano_pagamento: [{ id: 1, name: 'Plano 3x' }],
    operador_financeiro: [],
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

        if (key.includes('/api/forma_pagamento/json')) return respond(200, paginated([REGISTRO]));
        if (key.includes('/api/forma_pagamento/info/7')) return respond(200, { success: true, data: REGISTRO });
        if (key.includes('/api/plano_pagamento/json')) return respond(200, paginated([{ id: 1, name: 'Plano 3x' }]));
        if (key.includes('/api/operador_financeiro/json')) return respond(200, paginated([]));

        return respond(404, { message: 'not mocked: ' + key });
    });
};

const renderPage = () => render(
    <MemoryRouter>
        <UserContex.Provider value={{ getToken: () => 'token', dataUser: { type: 'internal' } }}>
            <FormaPagamento />
        </UserContex.Provider>
    </MemoryRouter>
);

const calls = (pattern) => global.fetch.mock.calls.filter(([url, options]) => `${options.method} ${url}`.includes(pattern));

beforeEach(() => {
    Swal.fire.mockClear();
});

test('lista, abre o menu de ações e exclui tratando a resposta 204', async () => {
    mockApi({ 'GET /api/forma_pagamento/destroy/7': [204] });
    renderPage();

    // Linha carregada (tabela desktop + card mobile)
    const cells = await screen.findAllByText('Cartão de crédito');
    expect(calls('/api/forma_pagamento/json')).toHaveLength(1);

    fireEvent.click(cells[0]);
    fireEvent.click(await screen.findByText('Excluir'));

    // Modal de exclusão mostra os detalhes do registro
    const confirmar = await screen.findByText('Confirmar exclusão');
    expect(await screen.findByText('Plano 3x')).toBeTruthy();

    fireEvent.click(confirmar);

    await waitFor(() => expect(Swal.fire).toHaveBeenCalledWith(expect.objectContaining({ icon: 'success', text: 'Excluído com sucesso' })));
    // Lista recarregada após excluir
    await waitFor(() => expect(calls('/api/forma_pagamento/json')).toHaveLength(2));
    await waitFor(() => expect(screen.queryByText('Confirmar exclusão')).toBeNull());
});

test('cadastro valida no front e exibe os erros de validação da API (422)', async () => {
    mockApi({
        'POST /api/forma_pagamento/store': [422, { message: 'The given data was invalid.', errors: { name: ['O nome já está em uso.'] } }],
    });
    renderPage();
    await screen.findAllByText('Cartão de crédito');

    fireEvent.click(screen.getAllByText('Forma de pagamento')[0]);
    const dialog = await screen.findByRole('dialog');

    // Envio vazio: validação do front, sem chamar a API
    fireEvent.click(within(dialog).getByText('Salvar'));
    expect((await within(dialog).findAllByText('Obrigatório')).length).toBeGreaterThan(0);
    expect(calls('/api/forma_pagamento/store')).toHaveLength(0);

    const change = (label, value) => fireEvent.change(within(dialog).getByLabelText(label), { target: { value } });
    change(/^Nome/, 'Pix');
    change(/^Código de cobrança/, 'PIX');
    change(/^Tipo/, 'dinheiro');
    change(/^Condição de pagamento/, 'a vista');
    change(/^Tem entrada/, 'no');
    change(/^Gera comissão/, 'no');
    change(/^Controla limite de crédito/, 'no');
    change(/^Tem acerto de caixa/, 'no');
    change(/^Usa operador financeiro/, 'no');

    await within(dialog).findByText('Plano 3x');
    const planos = within(dialog).getByLabelText(/^Planos de pagamento/);
    planos.options[0].selected = true;
    fireEvent.change(planos);

    fireEvent.click(within(dialog).getByText('Salvar'));

    await waitFor(() => expect(calls('/api/forma_pagamento/store')).toHaveLength(1));
    const [, options] = calls('/api/forma_pagamento/store')[0];
    expect(JSON.parse(options.body)).toEqual(expect.objectContaining({
        name: 'Pix', tipo: 'dinheiro', plano_pagamento_id: ['1'], operador_financeiro_id: [],
    }));

    await waitFor(() => expect(Swal.fire).toHaveBeenCalledWith(expect.objectContaining({ icon: 'error', html: 'O nome já está em uso.' })));
    // O modal continua aberto para correção
    expect(screen.getByRole('dialog')).toBeTruthy();
});
