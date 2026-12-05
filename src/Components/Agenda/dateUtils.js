/** Utilitários de data da agenda (sem dependências externas). Datas "locais", sem fuso. */

const pad = (n) => String(n).padStart(2, '0');

export const toISODate = (date) => `${date.getFullYear()}-${pad(date.getMonth() + 1)}-${pad(date.getDate())}`;

export const parseISODate = (value) => {
    const [y, m, d] = String(value || '').slice(0, 10).split('-').map(Number);
    if (!y || !m || !d) return null;
    return new Date(y, m - 1, d);
};

export const today = () => {
    const now = new Date();
    return new Date(now.getFullYear(), now.getMonth(), now.getDate());
};

export const addDays = (date, days) => new Date(date.getFullYear(), date.getMonth(), date.getDate() + days);
export const addMonths = (date, months) => new Date(date.getFullYear(), date.getMonth() + months, 1);
export const startOfMonth = (date) => new Date(date.getFullYear(), date.getMonth(), 1);
export const endOfMonth = (date) => new Date(date.getFullYear(), date.getMonth() + 1, 0);

/** Semana começando no domingo. */
export const startOfWeek = (date) => addDays(date, -date.getDay());

export const isSameDay = (a, b) => Boolean(a && b) && toISODate(a) === toISODate(b);

/** "14:30" / "14:30:00" -> 870 */
export const timeToMinutes = (value) => {
    const [h, m] = String(value || '').split(':').map(Number);
    if (Number.isNaN(h)) return null;
    return h * 60 + (Number.isNaN(m) ? 0 : m);
};

export const minutesToTime = (minutes) => `${pad(Math.floor(minutes / 60))}:${pad(minutes % 60)}`;

const fmt = (options) => new Intl.DateTimeFormat('pt-BR', options);

export const formatMonthYear = (date) => fmt({ month: 'long', year: 'numeric' }).format(date);
export const formatWeekday = (date) => fmt({ weekday: 'short' }).format(date).replace('.', '');
export const formatDayLong = (date) => fmt({ weekday: 'long', day: 'numeric', month: 'long' }).format(date);
export const formatShort = (date) => fmt({ day: 'numeric', month: 'short' }).format(date).replace('.', '');

export const WEEKDAY_NAMES = ['Dom', 'Seg', 'Ter', 'Qua', 'Qui', 'Sex', 'Sáb'];
