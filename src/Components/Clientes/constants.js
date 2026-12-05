export const SEXO_OPTIONS = [
    { label: 'Selecione...', value: '' },
    { label: 'Feminino', value: 'f' },
    { label: 'Masculino', value: 'm' },
];

export const sexoLabel = (value) => SEXO_OPTIONS.find((sexo) => sexo.value && sexo.value === value)?.label ?? '-';

export const onlyDigits = (value) => String(value ?? '').replace(/\D/g, '');

/** Formata CPF (11 dígitos) ou CNPJ (14 dígitos) para exibição. */
export const formatDocumento = (value) => {
    const digits = onlyDigits(value);
    if (digits.length === 11) return digits.replace(/(\d{3})(\d{3})(\d{3})(\d{2})/, '$1.$2.$3-$4');
    if (digits.length === 14) return digits.replace(/(\d{2})(\d{3})(\d{3})(\d{4})(\d{2})/, '$1.$2.$3/$4-$5');
    return value ?? '';
};

/** Endereço principal do cliente (a API devolve uma lista em `logradouro`). */
export const enderecoPrincipal = (record) => {
    const lista = Array.isArray(record?.logradouro) ? record.logradouro : (record?.logradouro ? [record.logradouro] : []);
    return lista.find((endereco) => String(endereco?.importancia ?? '').trim() === 'principal') ?? lista[0] ?? null;
};

/** Primeiro telefone do tipo informado ('celular' | 'fixo'). */
export const telefoneDoTipo = (record, tipo) => (record?.telefone ?? []).find((telefone) => telefone?.tipo === tipo)?.numero ?? '';
