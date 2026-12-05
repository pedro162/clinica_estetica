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

/** Pode ser concluído: ainda não foi finalizado nem cancelado. */
export const podeConcluirAtendimento = (status) => !isAtendimentoEncerrado(status);

const toNumber = (value) => {
    const number = Number(String(value ?? '').replace(',', '.'));
    return Number.isFinite(number) ? number : 0;
};

/** Valor a cobrar do atendimento = valor + acréscimo - desconto (nunca negativo). */
export const valorTotalAtendimento = ({ vr_atendimento, vr_desconto, vr_acrescimo } = {}) => Math.max(
    0,
    Math.round((toNumber(vr_atendimento) + toNumber(vr_acrescimo) - toNumber(vr_desconto) + Number.EPSILON) * 100) / 100
);

/** Descrição padrão da cobrança gerada a partir do atendimento. */
export const descricaoCobrancaAtendimento = (atendimento) => {
    const data = String(atendimento?.dt_inicio ?? '').slice(0, 10).split('-').reverse().join('/');
    const tipo = labelOf(TIPOS_ATENDIMENTO)(atendimento?.tipo ?? 'consulta');
    const profissional = atendimento?.name_profissional ?? atendimento?.profissional?.pessoa?.name;
    return [`${tipo} - atendimento nº ${atendimento?.id}`, data, profissional].filter(Boolean).join(' - ').slice(0, 255);
};
