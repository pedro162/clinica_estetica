import { FORMAT_MONEY } from '../../functions/index.js';

/** Valores aceitos pela API (financeiro_movimentacoes). */
export const TIPOS_MOVIMENTACAO = [
    { label: 'Crédito (entrada)', value: 'positiva' },
    { label: 'Débito (saída)', value: 'negativa' },
];

/** Origem da movimentação: tabela referenciada -> rótulo. */
export const REFERENCIAS = {
    conta_recebers: 'Contas a receber',
    conta_receber_items: 'Parcela / baixa de contas a receber',
    conta_pagars: 'Contas a pagar',
    conta_pagar_items: 'Pagamento de contas a pagar',
};

const withPlaceholder = (list, placeholder = 'Todos') => [{ label: placeholder, value: '' }, ...list];
const labelOf = (list) => (value) => list.find((item) => item.value === value)?.label ?? value ?? '-';

export const TIPO_MOVIMENTACAO_OPTIONS = withPlaceholder(TIPOS_MOVIMENTACAO);
export const YES_NO_FILTER_OPTIONS = withPlaceholder([
    { label: 'Sim', value: 'yes' },
    { label: 'Não', value: 'no' },
]);

export const tipoMovimentacaoLabel = labelOf(TIPOS_MOVIMENTACAO);
export const referenciaLabel = (value) => REFERENCIAS[value] ?? value ?? '-';

/** Valor absoluto formatado, só quando a movimentação é do tipo informado. */
export const valorSe = (row, tipo) => (row?.tp_movimentacao === tipo ? FORMAT_MONEY(Math.abs(Number(row?.vr_movimentacao) || 0)) : '-');
