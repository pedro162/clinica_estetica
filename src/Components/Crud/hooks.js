import React from 'react';
import useFetch from '../../Hooks/useFetch.js';
import { UserContex } from '../../Context/UserContex.js';
import { getList, getPaginator, getRecord } from '../../functions/apiData.js';
import { notifySuccess, notifyError } from '../../functions/notify.js';

/**
 * Carrega um registro pelo id.
 * `fetchOne(id, token)` deve retornar { url, options } (padrão dos endpoints).
 */
export const useRecord = (fetchOne, id) => {
    const { getToken } = React.useContext(UserContex);
    const { request, loading, error } = useFetch();
    const [json, setJson] = React.useState(null);

    React.useEffect(() => {
        let active = true;

        const load = async () => {
            if (!fetchOne || !(Number(id) > 0)) return;

            const { url, options } = fetchOne(id, getToken());
            const { json: result } = await request(url, options);

            if (active) setJson(result);
        };

        load();

        return () => { active = false; };
        // eslint-disable-next-line react-hooks/exhaustive-deps
    }, [id]);

    return {
        json,
        record: getRecord(json),
        loading: loading || (Number(id) > 0 && !json && !error),
        error,
    };
};

/**
 * Envio padrão de formulários de cadastro/edição.
 *  - id > 0  => update(id, data, token)
 *  - senão   => save(data, token)
 * Trata corretamente respostas 204 (sem corpo) e só considera sucesso
 * quando a requisição de fato deu certo.
 */
export const useCrudSubmit = ({ save, update, id, onSuccess, setCarregando, successMessage }) => {
    const { getToken } = React.useContext(UserContex);
    const fetchState = useFetch();
    const { request } = fetchState;

    const submit = async (values) => {
        setCarregando && setCarregando(true);

        const isUpdate = Number(id) > 0;
        const { url, options } = isUpdate
            ? update(id, values, getToken())
            : save(values, getToken());

        const { json, error } = await request(url, options);

        setCarregando && setCarregando(false);

        if (error) {
            notifyError(error);
            return { ok: false, error };
        }

        notifySuccess(successMessage || (isUpdate ? 'Atualizado com sucesso' : 'Cadastrado com sucesso'));
        onSuccess && onSuccess(json);

        return { ok: true, json };
    };

    return { submit, ...fetchState };
};

/**
 * Estado de listagem com filtros e paginação (paginator do Laravel).
 * `fetchAll(filters, token)` deve retornar { url, options }.
 */
export const useCrudList = ({ fetchAll, perPage = 10, usePagination = true }) => {
    const { getToken } = React.useContext(UserContex);
    const { request, loading, error } = useFetch();
    const [json, setJson] = React.useState(null);
    const [searched, setSearched] = React.useState(false);
    const lastFilters = React.useRef({});

    const doRequest = async (filters, pageUrl = null) => {
        const params = { ...filters };

        if (usePagination) {
            params.usePaginate = 1;
            params.nr_itens_per_page = perPage;
        }

        let { url, options } = fetchAll(params, getToken());

        // A URL de página do Laravel já traz ?page=N; os filtros seguem no corpo.
        if (pageUrl) url = pageUrl;

        const { json: result } = await request(url, options);
        setJson(result);
        setSearched(true);
    };

    /** Nova pesquisa: sempre volta para a primeira página. */
    const search = (filters = {}) => {
        lastFilters.current = filters;
        return doRequest(filters);
    };

    /** Recarrega mantendo filtros (ex.: após salvar/excluir). */
    const reload = () => doRequest(lastFilters.current);

    const paginator = getPaginator(json);

    const goTo = (pageUrl) => {
        if (pageUrl) doRequest(lastFilters.current, pageUrl);
    };

    const rows = getList(json);

    return {
        rows,
        loading,
        error,
        search,
        reload,
        nadaEncontrado: searched && !loading && rows.length === 0,
        pagination: {
            usePagination: usePagination && Boolean(paginator),
            nrPageAtual: paginator?.current_page,
            totalPageCount: paginator?.last_page,
            qtdItemsTo: paginator?.to,
            qtdItemsTotal: paginator?.total,
            firstPageRout: () => goTo(paginator?.first_page_url),
            previousPageRout: () => goTo(paginator?.prev_page_url),
            nextPageRout: () => goTo(paginator?.next_page_url),
            lastPageRout: () => goTo(paginator?.last_page_url),
        },
    };
};

/**
 * Carrega uma lista auxiliar (ex.: opções de select) uma única vez.
 */
export const useOptionsList = (fetchAll, params = {}) => {
    const { getToken } = React.useContext(UserContex);
    const { request, loading } = useFetch();
    const [list, setList] = React.useState([]);

    React.useEffect(() => {
        let active = true;

        const load = async () => {
            const { url, options } = fetchAll(params, getToken());
            const { json } = await request(url, options);
            if (active) setList(getList(json));
        };

        load();

        return () => { active = false; };
        // eslint-disable-next-line react-hooks/exhaustive-deps
    }, []);

    return { list, loading };
};

/**
 * Estado dos filtros de uma tela de listagem, integrado ao useCrudList.
 *  - emptyFilters: { campo: '' }  (valores iniciais / "limpar")
 *  - labels: { campo: 'Rótulo' }  (exibidos nos "chips" de filtros ativos)
 * - mapFilters(filtros): converte os filtros no formato esperado pela API antes da busca
 *   (ex.: periodToApi para dt_inicio/dt_fim -> dt_periodo).
 * Faz a primeira pesquisa automaticamente ao montar.
 */
export const useCrudFilters = ({ list, emptyFilters, labels = {}, defaultFilters = {}, mapFilters }) => {
    const initial = React.useMemo(() => ({ ...emptyFilters, ...defaultFilters }), []); // eslint-disable-line react-hooks/exhaustive-deps
    const [filters, setFilters] = React.useState(initial);
    const [appliedFilters, setAppliedFilters] = React.useState({});

    const pesquisar = (values = filters) => {
        const active = Object.fromEntries(
            Object.entries(values).filter(([, value]) => String(value ?? '').trim() !== '')
        );

        setAppliedFilters(Object.fromEntries(Object.entries(active).map(([key, value]) => [key, {
            label: labels[key] || key,
            value,
            resetFilter: () => {
                const next = { ...values, [key]: '' };
                setFilters(next);
                pesquisar(next);
            },
        }])));

        return list.search(mapFilters ? mapFilters(active) : active);
    };

    /** Volta ao estado inicial (filtros vazios + defaultFilters, ex.: tela aberta a partir de outro cadastro). */
    const limpar = () => {
        setFilters(initial);
        pesquisar(initial);
    };

    const setFilterValue = (name, value) => setFilters((prev) => ({ ...prev, [name]: value }));

    /** Props prontas para um campo do componente Filter. */
    const bind = (name) => ({
        name,
        value: filters[name] ?? '',
        onChange: ({ target }) => setFilterValue(name, target.value),
        onKeyUp: (ev) => ev.key === 'Enter' && pesquisar(),
    });

    React.useEffect(() => {
        pesquisar(initial);
        // eslint-disable-next-line react-hooks/exhaustive-deps
    }, []);

    return { filters, setFilterValue, appliedFilters, pesquisar, limpar, bind };
};

/**
 * Converte os filtros dt_inicio/dt_fim no filtro `dt_periodo` ("inicio,fim") aceito pela API.
 * Use como `mapFilters` do useCrudFilters.
 */
export const periodToApi = ({ dt_inicio: inicio, dt_fim: fim, ...filters }) => {
    if (!inicio && !fim) return filters;
    return { ...filters, dt_periodo: `${inicio || '1900-01-01'},${fim || '2999-12-31'}` };
};
