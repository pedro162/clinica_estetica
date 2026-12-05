/** Valores aceitos pela tabela atendimentos (API). */
export const TIPOS_ATENDIMENTO = [
    { label: 'Consulta', value: 'consulta' },
    { label: 'Avaliação', value: 'avaliacao' },
    { label: 'Procedimento', value: 'servico' },
    { label: 'Retorno', value: 'retorno' },
];

export const PRIORIDADES = [
    { label: 'Baixa', value: 'baixa' },
    { label: 'Normal', value: 'normal' },
    { label: 'Média', value: 'media' },
    { label: 'Alta', value: 'alta' },
    { label: 'Urgente', value: 'urgente' },
];

export const STATUS_ATENDIMENTO = [
    { label: 'Pendente', value: 'pendente' },
    { label: 'Remarcado', value: 'remarcado' },
    { label: 'Finalizado', value: 'finalizado' },
    { label: 'Cancelado', value: 'cancelado' },
];

const withPlaceholder = (list) => [{ label: 'Selecione...', value: '' }, ...list];
const labelOf = (list) => (value) => list.find((item) => item.value === value)?.label ?? value ?? '-';

export const TIPO_ATENDIMENTO_OPTIONS = withPlaceholder(TIPOS_ATENDIMENTO);
export const PRIORIDADE_OPTIONS = withPlaceholder(PRIORIDADES);
export const STATUS_ATENDIMENTO_OPTIONS = withPlaceholder(STATUS_ATENDIMENTO);

export const tipoAtendimentoLabel = labelOf(TIPOS_ATENDIMENTO);
export const prioridadeLabel = labelOf(PRIORIDADES);
export const statusAtendimentoLabel = labelOf(STATUS_ATENDIMENTO);

/** Atendimentos encerrados não podem mais ser editados nem cancelados. */
export const isAtendimentoEncerrado = (status) => ['cancelado', 'finalizado'].includes(status);
