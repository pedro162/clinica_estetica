export const SITUACAO_OPTIONS = [
    { label: 'Selecione...', value: '' },
    { label: 'Ativo', value: 'ativo' },
    { label: 'Inativo', value: 'inativo' },
];

export const situacaoLabel = (value) => SITUACAO_OPTIONS.find((item) => item.value === value)?.label ?? value;

export const filialName = (record) => record?.filial?.name_filial ?? record?.filial?.pessoa?.name ?? '';
