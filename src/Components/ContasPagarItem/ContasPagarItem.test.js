import React from 'react';
import { render, screen, fireEvent, waitFor, within } from '@testing-library/react';
import { MemoryRouter } from 'react-router-dom';
import Swal from 'sweetalert2';
import { UserContex } from '../../Context/UserContex.js';
import ContasPagarItem from './index.js';
import { periodoItemToApi, fornecedorDoItem } from './constants.js';
import { validate } from './Estornar/index.js';

jest.mock('sweetalert2', () => ({
    __esModule: true,
    default: { fire: jest.fn(() => Promise.resolve({ isConfirmed: true })) },
}));

const PAGO = {
    id: 21,
    conta_pagar_id: 5,
    status: 'pago',
    vrLiquido: '104.000',
    vrPago: '100.000',
    caixa_id: 3,
    caixa: { id: 3, name: 'Caixa principal' },
    dtBaixa: '2026-12-05 10:00:00',
    descricao: 'Pagamento do aluguel',
    conta_pagar: { id: 5, pessoa: { id: 9, name: 'Fornecedor Alfa' }, filial: { pessoa: { name: 'Matriz' } } },
};

const PROGRAMADO = { ...PAGO, id: 22, status: 'aberto', vrPago: '0.000', dtBaixa: null, caixa_id: null, caixa: null, descricao: 'Parcela programada' };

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

const mockApi = (overrides = {}) => {
    global.fetch = jest.fn((url, options = {}) => {
        const key = `${options.method} ${url.replace(/^https?:\/\/[^/]+/, '')}`;
        const handler = Object.entries(overrides).find(([pattern]) => key.includes(pattern));
        if (handler) return respond(...handler[1]);

        if (key.includes('/api/pagar/item/json')) return respond(200, paginated([PAGO, PROGRAMADO]));
        if (key.includes('/api/pagar/item/info/21')) return respond(200, { success: true, data: PAGO });
        if (key.includes('/api/caixa/json')) return respond(200, paginated([{ id: 3, name: 'Caixa principal', status_bloqueio: 'liberado' }]));

        return respond(404, { message: 'not mocked: ' + key });
    });
};

const renderPage = (props = {}) => render(
    <MemoryRouter>
        <UserContex.Provider value={{ getToken: () => 'token', dataUser: { type: 'internal' } }}>
            <ContasPagarItem {...props} />
        </UserContex.Provider>
    </MemoryRouter>
);

const calls = (pattern) => global.fetch.mock.calls.filter(([url, options]) => `${options.method} ${url}`.includes(pattern));

beforeEach(() => {
    Swal.fire.mockClear();
});

test('helpers do pagamento', () => {
    expect(fornecedorDoItem(PAGO)).toBe('Fornecedor Alfa');
    expect(periodoItemToApi({ dt_inicio: '', dt_fim: '2026-12-31', tp_periodo: 'dtPagamento' }))
        .toEqual({ dt_exercicio: '1900-01-01,2026-12-31', tp_exercicio: 'dtPagamento' });
    expect(validate({ caixa_id: '', descricao: ' ' })).toEqual({ caixa_id: expect.any(String), descricao: expect.any(String) });
});

test('filtra pela conta a pagar quando aberto a partir do contas a pagar', async () => {
    mockApi();
    renderPage({ defaultFilters: { conta_pagar_id: 5 } });

    await screen.findAllByText('Pagamento do aluguel');
    const [, options] = calls('/api/pagar/item/json')[0];
    expect(JSON.parse(options.body)).toEqual(expect.objectContaining({ conta_pagar_id: 5 }));
});

test('pagamento programado pode ser baixado ou excluído, mas não estornado', async () => {
    mockApi();
    renderPage();

    fireEvent.click((await screen.findAllByText('Parcela programada'))[0]);
    expect(await screen.findByText('Baixar')).toBeTruthy();
    expect(screen.getByText('Excluir')).toBeTruthy();
    expect(screen.queryByText('Estornar')).toBeNull();
});

test('estorna o pagamento informando caixa e motivo', async () => {
    mockApi({ 'PUT /api/pagar/item/21/estornar': [204] });
    renderPage();

    fireEvent.click((await screen.findAllByText('Pagamento do aluguel'))[0]);
    expect(screen.queryByText('Excluir')).toBeNull();
    fireEvent.click(await screen.findByText('Estornar'));

    const dialog = await screen.findByRole('dialog');
    expect(within(dialog).getByText(/volta para o caixa/)).toBeTruthy();
    await within(dialog).findByText('Caixa principal');

    // Sem motivo: validação do front, sem chamar a API.
    fireEvent.click(within(dialog).getByText('Salvar'));
    expect(await within(dialog).findByText('Informe o motivo do estorno')).toBeTruthy();
    expect(calls('/estornar')).toHaveLength(0);

    fireEvent.change(within(dialog).getByLabelText(/^Motivo do estorno/), { target: { value: 'Pagamento em duplicidade' } });
    fireEvent.click(within(dialog).getByText('Salvar'));

    await waitFor(() => expect(calls('/api/pagar/item/21/estornar')).toHaveLength(1));
    const [, options] = calls('/api/pagar/item/21/estornar')[0];
    expect(options.method).toBe('PUT');
    expect(JSON.parse(options.body)).toEqual({ caixa_id: 3, descricao: 'Pagamento em duplicidade' });

    await waitFor(() => expect(Swal.fire).toHaveBeenCalledWith(expect.objectContaining({ icon: 'success', text: 'Estorno realizado com sucesso' })));
});
