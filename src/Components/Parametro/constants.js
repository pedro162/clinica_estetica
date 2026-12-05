/** Tipos de parâmetro (enum `type` da tabela parametros na API). */
export const TIPOS_PARAMETRO = [
    { label: 'Padrão', value: 'default' },
    { label: 'Sistema', value: 'system' },
    { label: 'Usuário', value: 'user' },
];

export const TIPO_PARAMETRO_OPTIONS = [{ label: 'Selecione...', value: '' }, ...TIPOS_PARAMETRO];

export const tipoParametroLabel = (value) => TIPOS_PARAMETRO.find((tipo) => tipo.value === value)?.label ?? value ?? '-';
