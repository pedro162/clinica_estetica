/** Situações do contas a receber (tabela conta_recebers). */
export const STATUS_CONTA_RECEBER = [
    { label: 'Aberto', value: 'aberto' },
    { label: 'Pago', value: 'pago' },
    { label: 'Pago parcialmente', value: 'pago_parcial' },
    { label: 'Devolvido', value: 'devolvido' },
];

const labelOf = (list) => (value) => list.find((item) => item.value === value)?.label ?? value ?? '-';

export const STATUS_CONTA_RECEBER_OPTIONS = [{ label: 'Todos', value: '' }, ...STATUS_CONTA_RECEBER];
export const statusContaReceberLabel = labelOf(STATUS_CONTA_RECEBER);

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

/** Saldo em aberto de um contas a receber (listagem traz vrAberto; o "info" não). */
export const saldoAberto = (record) => {
    if (record?.vrAberto !== undefined && record?.vrAberto !== null) return round2(record.vrAberto);
    return round2(toNumber(record?.vrLiquido) - toNumber(record?.vrPago) - toNumber(record?.vrDevolvido));
};

/** Valor final da baixa = valor baixado + juros + multa + acréscimo - desconto. */
export const valorFinalBaixa = ({ vr_pago, vr_juros, vr_multa, vr_acrescimo, vr_desconto }) => round2(
    toNumber(vr_pago) + toNumber(vr_juros) + toNumber(vr_multa) + toNumber(vr_acrescimo) - toNumber(vr_desconto)
);

/** Pode receber pagamento: ainda aberto e com saldo. */
export const podeBaixar = (row) => row?.status === 'aberto' && saldoAberto(row) > 0;

/** Já recebeu algum valor: há baixas que podem ser estornadas nas parcelas. */
export const temRecebimento = (row) => ['pago', 'pago_parcial'].includes(row?.status) || toNumber(row?.vrPago) > 0;

/**
 * Converte dt_inicio/dt_fim/tp_periodo no filtro dt_exercicio/tp_exercicio aceito pela API.
 * Use como `mapFilters` do useCrudFilters.
 */
export const periodoExercicioToApi = ({ dt_inicio: inicio, dt_fim: fim, tp_periodo: tipo, ...filters }) => {
    if (!inicio && !fim) return filters;
    return { ...filters, dt_exercicio: `${inicio || '1900-01-01'},${fim || '2999-12-31'}`, tp_exercicio: tipo || 'vencimento' };
};
