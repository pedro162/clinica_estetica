/** Visões disponíveis no calendário. */
export const VIEWS = [
    { value: 'mes', label: 'Mês' },
    { value: 'semana', label: 'Semana' },
    { value: 'dia', label: 'Dia' },
    { value: 'lista', label: 'Lista' },
];

/** Faixa de horas exibida por padrão na semana/dia (expande se houver atendimentos fora dela). */
export const DAY_START_HOUR = 7;
export const DAY_END_HOUR = 21;
export const HOUR_HEIGHT = 56; // px
export const DEFAULT_DURATION = 60; // minutos, quando o atendimento não tem horário de término
export const SLOT_MINUTES = 30; // arredondamento ao clicar num horário vazio

/** Quantos atendimentos buscar (a API não filtra pela data do atendimento). */
export const FETCH_LIMIT = 1000;

/** Dias exibidos na visão de lista. */
export const LIST_DAYS = 30;

/** Classe de cor (Agenda.module.css) por situação do atendimento. */
export const STATUS_TONE = {
    pendente: 'primary',
    remarcado: 'warning',
    finalizado: 'success',
    cancelado: 'muted',
};
