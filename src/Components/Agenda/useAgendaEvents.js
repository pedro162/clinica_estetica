import React from 'react';
import useFetch from '../../Hooks/useFetch.js';
import { UserContex } from '../../Context/UserContex.js';
import { getList } from '../../functions/apiData.js';
import { CONSULTA_ENDPOINTS } from '../Consulta/Routes/index.js';
import { timeToMinutes } from './dateUtils.js';
import { DEFAULT_DURATION, FETCH_LIMIT } from './constants.js';

/** Converte um atendimento da API em evento do calendário. */
export const toEvent = (row) => {
    const date = String(row?.dt_inicio || '').slice(0, 10);
    const start = timeToMinutes(row?.hr_inicio) ?? 8 * 60;
    const sameDay = !row?.dt_fim || String(row.dt_fim).slice(0, 10) === date;
    const endRaw = sameDay ? timeToMinutes(row?.hr_fim) : null;
    const end = endRaw && endRaw > start ? endRaw : Math.min(start + DEFAULT_DURATION, 24 * 60);

    return {
        id: row.id,
        date,
        start,
        end,
        title: row.name_pessoa || row.name || 'Cliente',
        professional: row.name_profissional || '',
        status: row.status,
        tipo: row.tipo,
        raw: row,
    };
};

/**
 * Carrega os atendimentos da agenda.
 * Filtros enviados à API: profissional_id, pessoa_id, status.
 * O recorte por período é feito no front (a API só filtra pela data de criação).
 */
const useAgendaEvents = (filters) => {
    const { getToken } = React.useContext(UserContex);
    const { request, loading, error } = useFetch();
    const [rows, setRows] = React.useState([]);
    const key = JSON.stringify(filters);

    const load = React.useCallback(async () => {
        const params = Object.fromEntries(Object.entries(filters).filter(([, value]) => String(value ?? '').trim() !== ''));
        const { url, options } = CONSULTA_ENDPOINTS.all({ ...params, ordem: 'id-desc', limite: FETCH_LIMIT }, getToken());
        const { json } = await request(url, options);
        setRows(getList(json));
        // eslint-disable-next-line react-hooks/exhaustive-deps
    }, [key]);

    React.useEffect(() => { load(); }, [load]);

    const events = React.useMemo(
        () => rows.filter((row) => row?.dt_inicio).map(toEvent).sort((a, b) => a.date.localeCompare(b.date) || a.start - b.start),
        [rows]
    );

    return { events, loading, error, reload: load };
};

export default useAgendaEvents;
