/** Tipos de campo suportados pela ficha do cliente (ClientesFichas). */
export const TIPOS_ITEM = [
    { label: 'Texto', value: 'text' },
    { label: 'Texto longo', value: 'textarea' },
    { label: 'Número', value: 'number' },
    { label: 'Data', value: 'date' },
    { label: 'Lista de opções', value: 'select' },
    { label: 'Escolha única (radio)', value: 'radio' },
    { label: 'Múltipla escolha (checkbox)', value: 'checkbox' },
];

export const TIPO_ITEM_OPTIONS = [{ label: 'Selecione...', value: '' }, ...TIPOS_ITEM];

/** Tipos que exigem a lista de opções preenchida. */
export const TIPOS_COM_OPCOES = ['select', 'radio', 'checkbox'];

export const tipoItemLabel = (value) => TIPOS_ITEM.find((tipo) => tipo.value === value)?.label ?? value ?? '-';

const isBlank = (value) => String(value ?? '').trim() === '';

/**
 * Valida um item de ficha (regras de FormularioItenController na API).
 * Retorna um objeto { campo: mensagem } vazio quando está tudo certo.
 */
export const validateItem = (item = {}) => {
    const errors = {};

    ['name', 'label', 'type'].forEach((field) => {
        if (isBlank(item[field])) errors[field] = 'Obrigatório';
        else if (String(item[field]).trim().length < 2) errors[field] = 'Informe pelo menos 2 caracteres';
    });

    if (TIPOS_COM_OPCOES.includes(item.type) && isBlank(item.options)) {
        errors.options = 'Informe as opções separadas por ";"';
    }

    ['nr_linha', 'nr_coluna'].forEach((field) => {
        if (!isBlank(item[field]) && !(Number.isInteger(Number(item[field])) && Number(item[field]) >= 0)) {
            errors[field] = 'Informe um número inteiro';
        }
    });

    return errors;
};

/** Item vindo da API -> valores do formulário. */
export const itemToForm = (item = {}) => ({
    id: item?.id ?? '',
    name: item?.name ?? '',
    label: item?.label ?? '',
    type: item?.type ?? '',
    options: item?.options ?? '',
    default_value: item?.default_value ?? '',
    nr_linha: item?.nr_linha ?? '',
    nr_coluna: item?.nr_coluna ?? '',
});

/** Valores do formulário -> payload da API (opcionais vazios vão como null). */
export const itemToPayload = (item = {}) => ({
    ...item,
    id: item.id || undefined,
    options: isBlank(item.options) ? null : item.options,
    default_value: isBlank(item.default_value) ? null : item.default_value,
    nr_linha: isBlank(item.nr_linha) ? null : Number(item.nr_linha),
    nr_coluna: isBlank(item.nr_coluna) ? null : Number(item.nr_coluna),
});
