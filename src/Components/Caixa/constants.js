/** Valores aceitos pela API (StoreCashierRequest). */
export const TIPOS_CAIXA = [
    { label: 'Balcão', value: 'convencional' },
    { label: 'Banco', value: 'banco' },
];

export const STATUS_BLOQUEIO = [
    { label: 'Liberado', value: 'liberado' },
    { label: 'Bloqueado', value: 'bloqueado' },
];

export const STATUS_ABERTURA = [
    { label: 'Aberto', value: 'open' },
    { label: 'Fechado', value: 'close' },
];

const withPlaceholder = (list) => [{ label: 'Selecione...', value: '' }, ...list];
const labelOf = (list) => (value) => list.find((item) => item.value === value)?.label ?? value ?? '-';

export const TIPO_CAIXA_OPTIONS = withPlaceholder(TIPOS_CAIXA);
export const STATUS_BLOQUEIO_OPTIONS = withPlaceholder(STATUS_BLOQUEIO);

export const tipoCaixaLabel = labelOf(TIPOS_CAIXA);
export const statusBloqueioLabel = labelOf(STATUS_BLOQUEIO);
export const statusAberturaLabel = labelOf(STATUS_ABERTURA);
