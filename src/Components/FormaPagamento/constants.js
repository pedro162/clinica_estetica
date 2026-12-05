/**
 * Valores aceitos pela API (StorePaymentMethodRequest).
 */
export const TIPOS = [
    { label: 'Cartão de crédito', value: 'cartao_credito' },
    { label: 'Cartão de débito', value: 'cartao_debito' },
    { label: 'Boleto', value: 'boleto' },
    { label: 'Dinheiro', value: 'dinheiro' },
];

export const TIPOS_PAGAMENTO = [
    { label: 'À vista', value: 'a vista' },
    { label: 'A prazo', value: 'a prazo' },
    { label: 'Cartão', value: 'cartao' },
];

const labelOf = (list, value) => list.find((item) => item.value === value)?.label ?? value;

export const tipoLabel = (value) => labelOf(TIPOS, value);
export const tipoPagamentoLabel = (value) => labelOf(TIPOS_PAGAMENTO, value);
