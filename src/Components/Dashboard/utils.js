/**
 * Funções puras do painel (datas, períodos, variações e formatação).
 * Sem dependência de React: cobertas por Dashboard.test.js.
 */

const pad = (value) => String(value).padStart(2, '0');

/** Date -> 'YYYY-MM-DD' no fuso local (evita o deslocamento de toISOString). */
export const toYmd = (date) => `${date.getFullYear()}-${pad(date.getMonth() + 1)}-${pad(date.getDate())}`;

/** 'YYYY-MM-DD' -> Date local à meia-noite. */
export const fromYmd = (value) => {
    const [year, month, day] = String(value).slice(0, 10).split('-').map(Number);
    return new Date(year, month - 1, day);
};

export const PERIOD_PRESETS = [
    { value: 'hoje', label: 'Hoje' },
    { value: '7d', label: 'Últimos 7 dias' },
    { value: '30d', label: 'Últimos 30 dias' },
    { value: 'mes', label: 'Este mês' },
    { value: 'mes_anterior', label: 'Mês anterior' },
    { value: 'ano', label: 'Este ano' },
    { value: 'personalizado', label: 'Personalizado' },
];

/** Converte um atalho de período em { dt_inicio, dt_fim }. */
export const presetToRange = (preset, today = new Date()) => {
    const y = today.getFullYear();
    const m = today.getMonth();
    const d = today.getDate();
    const daysAgo = (n) => toYmd(new Date(y, m, d - n));

    switch (preset) {
        case 'hoje': return { dt_inicio: toYmd(today), dt_fim: toYmd(today) };
        case '7d': return { dt_inicio: daysAgo(6), dt_fim: toYmd(today) };
        case '30d': return { dt_inicio: daysAgo(29), dt_fim: toYmd(today) };
        case 'mes_anterior': return { dt_inicio: toYmd(new Date(y, m - 1, 1)), dt_fim: toYmd(new Date(y, m, 0)) };
        case 'ano': return { dt_inicio: toYmd(new Date(y, 0, 1)), dt_fim: toYmd(new Date(y, 11, 31)) };
        case 'mes':
        default: return { dt_inicio: toYmd(new Date(y, m, 1)), dt_fim: toYmd(new Date(y, m + 1, 0)) };
    }
};

/** Quantidade de dias do período (inclusivo). */
export const daysBetween = (inicio, fim) => Math.round((fromYmd(fim) - fromYmd(inicio)) / 86400000) + 1;

/** Valida o período personalizado com as mesmas regras da API (DashboardRequest). */
export const validateRange = ({ dt_inicio: inicio, dt_fim: fim }) => {
    if (!inicio || !fim) return 'Informe as duas datas.';
    if (fim < inicio) return 'A data final deve ser igual ou posterior à inicial.';
    if (daysBetween(inicio, fim) > 366) return 'O período pode ter no máximo 366 dias.';
    return null;
};

export const toNumber = (value) => {
    const number = Number(value);
    return Number.isFinite(number) ? number : 0;
};

/**
 * Variação percentual entre o período atual e o anterior.
 * Retorna null quando não há base de comparação (anterior = 0).
 */
export const variation = (current, previous) => {
    const prev = toNumber(previous);
    if (prev === 0) return null;
    return ((toNumber(current) - prev) / Math.abs(prev)) * 100;
};

/**
 * Tom da variação: para receitas, subir é bom; para despesas (`inverse`), subir é ruim.
 * Variações abaixo de 0,5% são neutras.
 */
export const variationTone = (value, inverse = false) => {
    if (value === null || value === undefined || Math.abs(value) < 0.5) return 'neutral';
    const good = inverse ? value < 0 : value > 0;
    return good ? 'good' : 'bad';
};

const moneyFormatter = new Intl.NumberFormat('pt-BR', { style: 'currency', currency: 'BRL' });
const compactFormatter = new Intl.NumberFormat('pt-BR', { notation: 'compact', maximumFractionDigits: 1 });
const integerFormatter = new Intl.NumberFormat('pt-BR');

export const formatMoney = (value) => moneyFormatter.format(toNumber(value));

/** Valor curto para eixos: R$ 1,2 mil / R$ 3,4 mi. */
export const formatMoneyShort = (value) => {
    const number = toNumber(value);
    return Math.abs(number) < 1000 ? `R$ ${integerFormatter.format(Math.round(number))}` : `R$ ${compactFormatter.format(number)}`;
};

export const formatInteger = (value) => integerFormatter.format(Math.round(toNumber(value)));

export const formatPercent = (value, digits = 1) => `${toNumber(value).toLocaleString('pt-BR', {
    minimumFractionDigits: digits,
    maximumFractionDigits: digits,
})}%`;

/** Variação com sinal: +12,3% / −4,0%. */
export const formatVariation = (value) => {
    if (value === null || value === undefined) return null;
    const sign = value > 0 ? '+' : value < 0 ? '−' : '';
    return `${sign}${formatPercent(Math.abs(value))}`;
};

/** 'YYYY-MM' -> 'dez/26'. */
export const formatMonth = (value) => {
    const [year, month] = String(value).split('-').map(Number);
    if (!year || !month) return String(value ?? '');
    const name = new Date(year, month - 1, 1).toLocaleDateString('pt-BR', { month: 'short' }).replace('.', '');
    return `${name}/${String(year).slice(2)}`;
};

/** 'YYYY-MM-DD' -> '05/12'. */
export const formatDayShort = (value) => {
    const [, month, day] = String(value).slice(0, 10).split('-');
    return day && month ? `${day}/${month}` : String(value ?? '');
};

/** 'YYYY-MM-DD' -> '05/12/2026'. */
export const formatDate = (value) => {
    const [year, month, day] = String(value ?? '').slice(0, 10).split('-');
    return day && month && year ? `${day}/${month}/${year}` : '-';
};

/**
 * Completa a série diária com zeros nos dias sem registro,
 * para que o gráfico mostre o período inteiro (a API só devolve dias com movimento).
 */
export const fillDailySeries = (rows, inicio, fim, key = 'total') => {
    if (!inicio || !fim) return [];
    const byDay = new Map((Array.isArray(rows) ? rows : []).map((row) => [String(row.data).slice(0, 10), toNumber(row[key])]));
    const result = [];
    const end = fromYmd(fim);

    for (let day = fromYmd(inicio); day <= end; day = new Date(day.getFullYear(), day.getMonth(), day.getDate() + 1)) {
        const ymd = toYmd(day);
        result.push({ data: ymd, [key]: byDay.get(ymd) ?? 0 });
    }

    return result;
};

/**
 * Mantém as `limit - 1` maiores fatias e soma o restante em "Outros"
 * (evita barras demais e cores além da paleta).
 */
export const topWithOthers = (rows, { labelKey, valueKey, limit = 6, othersLabel = 'Outros' }) => {
    const sorted = [...(Array.isArray(rows) ? rows : [])]
        .map((row) => ({ label: row[labelKey] || 'Não informado', value: toNumber(row[valueKey]) }))
        .filter((row) => row.value > 0)
        .sort((a, b) => b.value - a.value);

    if (sorted.length <= limit) return sorted;

    const head = sorted.slice(0, limit - 1);
    const rest = sorted.slice(limit - 1).reduce((sum, row) => sum + row.value, 0);
    return [...head, { label: othersLabel, value: rest }];
};

/** Percentual de uma parte sobre o total (0 quando total = 0). */
export const share = (part, total) => (toNumber(total) > 0 ? (toNumber(part) / toNumber(total)) * 100 : 0);
