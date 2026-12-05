export const DIAS_SEMANA = [
    { label: 'Segunda-feira', value: 1 },
    { label: 'Terça-feira', value: 2 },
    { label: 'Quarta-feira', value: 3 },
    { label: 'Quinta-feira', value: 4 },
    { label: 'Sexta-feira', value: 5 },
    { label: 'Sábado', value: 6 },
    { label: 'Domingo', value: 7 },
];

export const DIAS_SEMANA_OPTIONS = [{ label: 'Selecione...', value: '' }, ...DIAS_SEMANA];

/** nr_dia segue a ISO-8601 (1 = segunda ... 7 = domingo). */
export const diaSemanaLabel = (value) => DIAS_SEMANA.find((dia) => String(dia.value) === String(value))?.label ?? value ?? '-';
