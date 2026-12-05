/** Situações do pagamento (tabela conta_pagar_items). */
export const STATUS_ITEM = [
    { label: 'Programado', value: 'aberto' },
    { label: 'Pago', value: 'pago' },
    { label: 'Estornado', value: 'estornado' },
    { label: 'Devolvido', value: 'devolvido' },
];

const labelOf = (list) => (value) => list.find((item) => item.value === value)?.label ?? value ?? '-';

export const STATUS_ITEM_OPTIONS = [{ label: 'Todos', value: '' }, ...STATUS_ITEM];
export const statusItemLabel = labelOf(STATUS_ITEM);

/** Data usada pelo filtro de período (API: tp_exercicio = coluna da tabela). */
export const TIPO_PERIODO_ITEM_OPTIONS = [
    { label: 'Baixa', value: 'dtBaixa' },
    { label: 'Pagamento previsto', value: 'dtPagamento' },
    { label: 'Criação', value: 'created_at' },
];

export const fornecedorDoItem = (row) => row?.conta_pagar?.pessoa?.name ?? row?.name ?? '';
export const filialDoItem = (row) => row?.conta_pagar?.filial?.pessoa?.name ?? row?.conta_pagar?.filial?.name ?? row?.conta_pagar?.filial_id;

export const periodoItemToApi = ({ dt_inicio: inicio, dt_fim: fim, tp_periodo: tipo, ...filters }) => {
    if (!inicio && !fim) return filters;
    return { ...filters, dt_exercicio: `${inicio || '1900-01-01'},${fim || '2999-12-31'}`, tp_exercicio: tipo || 'dtBaixa' };
};
