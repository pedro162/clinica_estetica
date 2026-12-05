/** Tipos de serviço aceitos pela API (StoreServiceRequest: in:mensalidade,outros). */
export const TIPOS_SERVICO = [
    { label: 'Mensalidade', value: 'mensalidade' },
    { label: 'Outros', value: 'outros' },
];

export const TIPO_SERVICO_OPTIONS = [{ label: 'Selecione...', value: '' }, ...TIPOS_SERVICO];

export const tipoServicoLabel = (value) => TIPOS_SERVICO.find((tipo) => tipo.value === value)?.label ?? value ?? '-';
