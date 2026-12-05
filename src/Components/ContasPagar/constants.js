/** Situações do contas a pagar (tabela conta_pagars). */
export const STATUS_CONTA_PAGAR = [
    { label: 'Aberto', value: 'aberto' },
    { label: 'Pago', value: 'pago' },
    { label: 'Devolvido', value: 'devolvido' },
];

/** Categorias de despesa aceitas pela API (App\ContaPagar::CATEGORIAS). */
export const CATEGORIAS_CONTA_PAGAR = [
    { label: 'Fornecedores', value: 'fornecedores' },
    { label: 'Aluguel', value: 'aluguel' },
    { label: 'Folha de pagamento', value: 'folha_pagamento' },
    { label: 'Impostos e taxas', value: 'impostos' },
    { label: 'Serviços de terceiros', value: 'servicos_terceiros' },
    { label: 'Água, luz, telefone e internet', value: 'utilidades' },
    { label: 'Marketing', value: 'marketing' },
    { label: 'Manutenção', value: 'manutencao' },
    { label: 'Materiais e insumos', value: 'materiais' },
    { label: 'Equipamentos', value: 'equipamentos' },
    { label: 'Tarifas bancárias', value: 'tarifas_bancarias' },
    { label: 'Outros', value: 'outros' },
];

const labelOf = (list) => (value) => list.find((item) => item.value === value)?.label ?? value ?? '-';

export const STATUS_CONTA_PAGAR_OPTIONS = [{ label: 'Todos', value: '' }, ...STATUS_CONTA_PAGAR];
export const CATEGORIA_FILTER_OPTIONS = [{ label: 'Todas', value: '' }, ...CATEGORIAS_CONTA_PAGAR];
export const CATEGORIA_OPTIONS = [{ label: 'Selecione...', value: '' }, ...CATEGORIAS_CONTA_PAGAR];
export const statusContaPagarLabel = labelOf(STATUS_CONTA_PAGAR);
export const categoriaLabel = labelOf(CATEGORIAS_CONTA_PAGAR);

export const VENCIDO_OPTIONS = [
    { label: 'Todos', value: '' },
    { label: 'Somente vencidos', value: 'yes' },
    { label: 'A vencer', value: 'no' },
];

/** Data usada pelo filtro de período (API: tp_exercicio). */
export const TIPO_PERIODO_OPTIONS = [
    { label: 'Vencimento', value: 'vencimento' },
    { label: 'Criação', value: 'criacao' },
];

export const toNumber = (value) => {
    const number = Number(String(value ?? '').replace(',', '.'));
    return Number.isFinite(number) ? number : 0;
};

export const round2 = (value) => Math.round((toNumber(value) + Number.EPSILON) * 100) / 100;

/**
 * Saldo em aberto de um contas a pagar.
 * A listagem traz vrAberto; o "info" não. vrPago guarda só o principal pago (sem juros/multa).
 */
export const saldoAberto = (record) => {
    if (record?.vrAberto !== undefined && record?.vrAberto !== null) return round2(record.vrAberto);
    return round2(toNumber(record?.vrLiquido) - toNumber(record?.vrPago) - toNumber(record?.vrDevolvido));
};

/** Valor final do pagamento = principal + juros + multa + acréscimo - desconto. */
export const valorFinalBaixa = ({ vr_pago, vr_juros, vr_multa, vr_acrescimo, vr_desconto }) => round2(
    toNumber(vr_pago) + toNumber(vr_juros) + toNumber(vr_multa) + toNumber(vr_acrescimo) - toNumber(vr_desconto)
);

/** Pode ser paga: ainda aberta e com saldo. */
export const podeBaixar = (row) => row?.status === 'aberto' && saldoAberto(row) > 0;

/** Já teve pagamento: há baixas que podem ser estornadas em "Pagamentos". */
export const temPagamento = (row) => row?.status === 'pago' || toNumber(row?.vrPago) > 0;

/** Valores só podem ser alterados enquanto não houver pagamento (regra da API). */
export const podeEditar = (row) => row?.status === 'aberto' && !temPagamento(row);

/** Vencida: aberta e com vencimento anterior a hoje (comparação por data local). */
export const estaVencida = (row, hoje = new Date()) => {
    if (row?.status !== 'aberto' || !row?.dtVencimento) return false;
    const today = `${hoje.getFullYear()}-${String(hoje.getMonth() + 1).padStart(2, '0')}-${String(hoje.getDate()).padStart(2, '0')}`;
    return String(row.dtVencimento).slice(0, 10) < today;
};

/**
 * Converte dt_inicio/dt_fim/tp_periodo no filtro dt_exercicio/tp_exercicio aceito pela API.
 * Use como `mapFilters` do useCrudFilters.
 */
export const periodoExercicioToApi = ({ dt_inicio: inicio, dt_fim: fim, tp_periodo: tipo, ...filters }) => {
    if (!inicio && !fim) return filters;
    return { ...filters, dt_exercicio: `${inicio || '1900-01-01'},${fim || '2999-12-31'}`, tp_exercicio: tipo || 'vencimento' };
};
