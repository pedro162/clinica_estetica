/**
 * Máscaras de texto usadas pelo FormField (type="cpfcnpj" | "phone" | "cep").
 * Funções puras: recebem o que foi digitado (com ou sem máscara) e devolvem o valor formatado.
 * Os formulários continuam limpando os dígitos antes de enviar quando a API exige (ex.: onlyDigits).
 */

export const digits = (value) => String(value ?? '').replace(/\D/g, '');

/** Aplica um padrão em que "9" é um dígito: applyPattern('12345678', '99999-999') -> '12345-678'. */
const applyPattern = (value, pattern) => {
    const numbers = digits(value);
    let result = '';
    let index = 0;

    for (const char of pattern) {
        if (index >= numbers.length) break;
        if (char === '9') {
            result += numbers[index];
            index += 1;
        } else {
            result += char;
        }
    }

    return result;
};

/** CPF até 11 dígitos (000.000.000-00); a partir de 12, CNPJ (00.000.000/0000-00). */
export const formatCpfCnpj = (value) => {
    const numbers = digits(value).slice(0, 14);
    return numbers.length <= 11 ? applyPattern(numbers, '999.999.999-99') : applyPattern(numbers, '99.999.999/9999-99');
};

/** Fixo (00) 0000-0000 ou celular (00) 00000-0000. */
export const formatPhone = (value) => {
    const numbers = digits(value).slice(0, 11);
    return numbers.length <= 10 ? applyPattern(numbers, '(99) 9999-9999') : applyPattern(numbers, '(99) 99999-9999');
};

export const formatCep = (value) => applyPattern(digits(value).slice(0, 8), '99999-999');

export const TEXT_MASKS = {
    cpfcnpj: { format: formatCpfCnpj, inputMode: 'numeric', placeholder: '000.000.000-00', maxLength: 18 },
    phone: { format: formatPhone, inputMode: 'tel', placeholder: '(00) 00000-0000', maxLength: 15 },
    cep: { format: formatCep, inputMode: 'numeric', placeholder: '00000-000', maxLength: 9 },
};

/**
 * Converte o valor guardado no formulário para número (aceita 12.5, "12.500", "12,5").
 * Strings da API como "1500.000" usam ponto decimal; com vírgula, o ponto é separador de milhar.
 */
export const toMaskNumber = (value) => {
    if (value === null || value === undefined || value === '') return '';
    if (typeof value === 'number') return Number.isFinite(value) ? value : '';

    const text = String(value).trim();
    const normalized = text.includes(',') ? text.replace(/\./g, '').replace(',', '.') : text;
    const number = Number(normalized.replace(/[^\d.-]/g, ''));
    return Number.isFinite(number) ? number : '';
};
