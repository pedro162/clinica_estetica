import React from 'react';
import useFetch from '../../Hooks/useFetch.js';
import { UserContex } from '../../Context/UserContex.js';
import { getRecord } from '../../functions/apiData.js';
import { DASHBOARD_ENDPOINTS } from './Routes/index.js';

/**
 * Carrega os indicadores sempre que os filtros mudam.
 * Ignora respostas de requisições antigas (troca rápida de período/filial).
 */
const useDashboard = (filters) => {
    const { getToken } = React.useContext(UserContex);
    const { request, loading, error } = useFetch();
    const [data, setData] = React.useState(null);
    const [lastUpdate, setLastUpdate] = React.useState(null);
    const requestId = React.useRef(0);
    const key = JSON.stringify(filters);

    const load = React.useCallback(async () => {
        const current = ++requestId.current;
        const payload = Object.fromEntries(Object.entries(filters).filter(([, value]) => value !== '' && value !== null && value !== undefined));
        const { url, options } = DASHBOARD_ENDPOINTS.indicadores(payload, getToken());
        const { json, error: requestError } = await request(url, options);

        if (current !== requestId.current) return;
        if (!requestError) {
            setData(getRecord(json));
            setLastUpdate(new Date());
        }
        // eslint-disable-next-line react-hooks/exhaustive-deps
    }, [key]);

    React.useEffect(() => {
        load();
    }, [load]);

    return { data, loading, error, reload: load, lastUpdate };
};

export default useDashboard;
