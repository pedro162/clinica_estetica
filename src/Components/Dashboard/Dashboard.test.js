import React from 'react';
import { render, screen, fireEvent, waitFor } from '@testing-library/react';
import { MemoryRouter } from 'react-router-dom';
import { UserContex } from '../../Context/UserContex.js';
import Dashboard from './index.js';
import {
    presetToRange, validateRange, variation, variationTone, formatVariation, fillDailySeries, topWithOthers, formatMonth,
    daysBetween, formatMoney as formatMoneyRaw,
} from './utils.js';

// O testing-library normaliza espaços do DOM (o Intl usa espaço não separável em "R$ 1,00").
const formatMoney = (value) => formatMoneyRaw(value).replace(/\s/g, ' ');

jest.mock('sweetalert2', () => ({
    __esModule: true,
    default: { fire: jest.fn(() => Promise.resolve({ isConfirmed: true })) },
}));

// jsdom não mede elementos (nem tem ResizeObserver): renderiza os gráficos com tamanho fixo.
jest.mock('recharts', () => {
    const ReactLib = require('react');
    const actual = jest.requireActual('recharts');
    return {
        ...actual,
        ResponsiveContainer: ({ children, height }) => ReactLib.cloneElement(children, { width: 800, height: height || 260 }),
    };
});

const INDICADORES = {
    periodo: { inicio: '2026-12-01', fim: '2026-12-31', anterior_inicio: '2026-10-31', anterior_fim: '2026-11-30', hoje: '2026-12-05', filial_id: null },
    agendamentos: {
        total: 40, pendentes: 10, remarcados: 2, finalizados: 25, cancelados: 3, taxa_cancelamento: 7.5, taxa_conclusao: 67.6,
        hoje: 4, proximos_7_dias: 12, total_periodo_anterior: 32,
        por_dia: [{ data: '2026-12-02', total: 6 }, { data: '2026-12-03', total: 9 }],
        por_tipo: [{ tipo: 'consulta', total: 30 }],
        por_profissional: [{ profissional_id: 1, profissional: 'Dra. Ana', total: 30, finalizados: 20 }],
        proximos: [{ id: 1, dt_inicio: '2026-12-06', hr_inicio: '09:30:00', tipo: 'consulta', status: 'pendente', cliente: 'Maria Souza', profissional: 'Dra. Ana' }],
    },
    atendimentos: {
        concluidas: 20, valor_concluidas: 8000, canceladas: 1, abertas: 5, valor_abertas: 1500, ticket_medio: 400,
        concluidas_periodo_anterior: 15, valor_concluidas_periodo_anterior: 6000,
    },
    recebimentos: { valor: 9000, quantidade: 30, ticket_medio: 300, valor_periodo_anterior: 10000, por_forma_pagamento: [{ forma: 'Pix', valor: 6000 }, { forma: 'Cartão', valor: 3000 }] },
    contas_receber: {
        quantidade: 10, valor: 5000, vencido_quantidade: 2, vencido_valor: 700, vence_hoje: 0, a_vencer_7_dias: 1000, a_vencer_30_dias: 3000, inadimplencia: 14,
    },
    contas_pagar: {
        quantidade: 6, valor: 4200, vencido_quantidade: 1, vencido_valor: 350, vence_hoje: 200, a_vencer_7_dias: 900, a_vencer_30_dias: 2500, inadimplencia: 8.3,
        pago_periodo: 3500, pagamentos_periodo: 8, pago_periodo_anterior: 3500,
        por_categoria: [{ categoria: 'aluguel', categoria_label: 'Aluguel', valor: 2000 }, { categoria: 'materiais', categoria_label: 'Materiais e insumos', valor: 1500 }],
        proximos_vencimentos: [{ id: 77, descricao: 'Conta de luz', categoria: 'utilidades', categoria_label: 'Água, luz, telefone e internet', dtVencimento: '2026-12-01', fornecedor: 'Energisa', valor: 350 }],
    },
    fluxo_caixa: {
        saldo_caixas: 12500, resultado_periodo: 5500,
        mensal: [
            { mes: '2026-07', recebido: 0, pago: 0, saldo: 0 }, { mes: '2026-08', recebido: 0, pago: 0, saldo: 0 },
            { mes: '2026-09', recebido: 0, pago: 0, saldo: 0 }, { mes: '2026-10', recebido: 8000, pago: 3000, saldo: 5000 },
            { mes: '2026-11', recebido: 10000, pago: 3500, saldo: 6500 }, { mes: '2026-12', recebido: 9000, pago: 3500, saldo: 5500 },
        ],
    },
};

const respond = (status, body) => Promise.resolve({
    ok: status >= 200 && status < 300,
    status,
    statusText: '',
    text: () => Promise.resolve(body === undefined ? '' : JSON.stringify(body)),
});

const mockApi = () => {
    global.fetch = jest.fn((url, options = {}) => {
        const key = `${options.method} ${url.replace(/^https?:\/\/[^/]+/, '')}`;
        if (key.includes('/api/dashboard/indicadores')) return respond(200, { success: true, data: INDICADORES });
        if (key.includes('/api/filial/json')) return respond(200, { mensagem: [{ id: 2, name: 'Filial Centro' }] });
        return respond(404, { message: 'not mocked: ' + key });
    });
};

const calls = (pattern) => global.fetch.mock.calls.filter(([url, options]) => `${options.method} ${url}`.includes(pattern));
const lastBody = (pattern) => JSON.parse(calls(pattern).slice(-1)[0][1].body);

describe('utils do painel', () => {
    const hoje = new Date(2026, 11, 5);

    test('atalhos de período', () => {
        expect(presetToRange('mes', hoje)).toEqual({ dt_inicio: '2026-12-01', dt_fim: '2026-12-31' });
        expect(presetToRange('mes_anterior', hoje)).toEqual({ dt_inicio: '2026-11-01', dt_fim: '2026-11-30' });
        expect(presetToRange('7d', hoje)).toEqual({ dt_inicio: '2026-11-29', dt_fim: '2026-12-05' });
        expect(presetToRange('hoje', hoje)).toEqual({ dt_inicio: '2026-12-05', dt_fim: '2026-12-05' });
        expect(daysBetween('2026-12-01', '2026-12-31')).toBe(31);
    });

    test('validação do período segue a API (ordem e máximo de 366 dias)', () => {
        expect(validateRange({ dt_inicio: '2026-12-01', dt_fim: '2026-12-31' })).toBeNull();
        expect(validateRange({ dt_inicio: '2026-12-10', dt_fim: '2026-12-01' })).toMatch(/posterior/);
        expect(validateRange({ dt_inicio: '2025-01-01', dt_fim: '2026-12-31' })).toMatch(/366/);
        expect(validateRange({ dt_inicio: '', dt_fim: '2026-12-31' })).toMatch(/duas datas/);
    });

    test('variação contra o período anterior e o tom (despesas invertem)', () => {
        expect(variation(120, 100)).toBeCloseTo(20);
        expect(variation(50, 0)).toBeNull();
        expect(variationTone(20)).toBe('good');
        expect(variationTone(20, true)).toBe('bad');
        expect(variationTone(0.2)).toBe('neutral');
        expect(formatVariation(-4)).toBe('−4,0%');
    });

    test('série diária completa os dias sem movimento', () => {
        const rows = fillDailySeries([{ data: '2026-12-02', total: 3 }], '2026-12-01', '2026-12-03');
        expect(rows).toEqual([{ data: '2026-12-01', total: 0 }, { data: '2026-12-02', total: 3 }, { data: '2026-12-03', total: 0 }]);
    });

    test('ranking agrupa o excedente em "Outros"', () => {
        const rows = [1, 2, 3, 4].map((n) => ({ nome: `C${n}`, valor: n * 10 }));
        expect(topWithOthers(rows, { labelKey: 'nome', valueKey: 'valor', limit: 3 }))
            .toEqual([{ label: 'C4', value: 40 }, { label: 'C3', value: 30 }, { label: 'Outros', value: 30 }]);
    });

    test('rótulo de mês', () => {
        expect(formatMonth('2026-12')).toBe('dez/26');
    });
});

const renderDashboard = (user = { type: 'internal', name: 'Pedro Aguiar' }) => render(
    <MemoryRouter>
        <UserContex.Provider value={{ getToken: () => 'token', dataUser: user }}>
            <Dashboard />
        </UserContex.Provider>
    </MemoryRouter>
);

test('exibe KPIs, alertas e listas com os dados da API', async () => {
    mockApi();
    renderDashboard();

    expect(await screen.findByText(formatMoney(9000))).toBeTruthy();
    expect(screen.getByText('Olá, Pedro')).toBeTruthy();

    // Recebido caiu 10% (ruim) e o pago ficou estável (neutro).
    expect(screen.getByText('−10,0%')).toBeTruthy();
    expect(screen.getByText(formatMoney(12500))).toBeTruthy();

    // Alertas acionáveis
    expect(screen.getByText(`1 conta(s) a pagar vencida(s): ${formatMoney(350)}`)).toBeTruthy();
    expect(screen.getByText(`A pagar hoje: ${formatMoney(200)}`)).toBeTruthy();
    expect(screen.getByText(`2 conta(s) a receber vencida(s): ${formatMoney(700)}`)).toBeTruthy();

    // Listas
    expect(screen.getByText('Maria Souza')).toBeTruthy();
    expect(screen.getByText('Conta de luz')).toBeTruthy();
    expect(screen.getAllByText('Vencida').length).toBeGreaterThan(0);
    expect(screen.getAllByText('Dra. Ana').length).toBeGreaterThan(0);

    // Filtro inicial: mês atual, sem filial
    const body = lastBody('/api/dashboard/indicadores');
    expect(body).toEqual(presetToRange('mes'));
});

test('troca de período e filial refaz a consulta; período inválido não consulta', async () => {
    mockApi();
    renderDashboard();
    await screen.findByText(formatMoney(9000));
    await screen.findByText('Filial Centro');

    fireEvent.change(screen.getByLabelText('Filial'), { target: { value: '2' } });
    await waitFor(() => expect(lastBody('/api/dashboard/indicadores')).toEqual(expect.objectContaining({ filial_id: '2' })));

    fireEvent.change(screen.getByLabelText('Período'), { target: { value: 'mes_anterior' } });
    await waitFor(() => expect(lastBody('/api/dashboard/indicadores')).toEqual(expect.objectContaining(presetToRange('mes_anterior'))));

    const antes = calls('/api/dashboard/indicadores').length;
    fireEvent.change(screen.getByLabelText('Período'), { target: { value: 'personalizado' } });
    fireEvent.change(screen.getByLabelText('De'), { target: { value: '2026-12-20' } });
    fireEvent.change(screen.getByLabelText('Até'), { target: { value: '2026-12-01' } });

    expect((await screen.findByRole('alert')).textContent).toMatch(/posterior/);
    // A seleção "personalizado" parte do mês atual (válido) e pode consultar uma vez; depois do erro, não consulta mais.
    const depoisDoErro = calls('/api/dashboard/indicadores').length;
    expect(depoisDoErro - antes).toBeLessThanOrEqual(2);
    fireEvent.change(screen.getByLabelText('Filial'), { target: { value: '' } });
    await new Promise((resolve) => setTimeout(resolve, 50));
    expect(calls('/api/dashboard/indicadores')).toHaveLength(depoisDoErro);
});

test('alterna o gráfico para a tabela acessível', async () => {
    mockApi();
    renderDashboard();
    await screen.findByText(formatMoney(9000));

    const grupo = screen.getByRole('group', { name: /Fluxo de caixa/ });
    fireEvent.click(grupo.querySelector('button[aria-pressed="false"]'));

    // A tabela traz o saldo do mês, que o gráfico só mostra no tooltip.
    expect(await screen.findByText(formatMoney(6500))).toBeTruthy();
});
