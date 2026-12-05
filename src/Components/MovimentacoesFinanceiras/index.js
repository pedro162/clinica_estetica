import React from 'react';
import { RECORD_NUMBER_PER_REQUEST } from '../../api/endpoints/geral.js';
import useErrorAlert from '../../Hooks/useErrorAlert.js';
import { toOptions } from '../../functions/apiData.js';
import { CrudPage, useCrudList, useCrudFilters, useOptionsList, periodToApi } from '../Crud/index.js';
import { CAIXA_ENDPOINTS } from '../Caixa/Routes/index.js';
import { MOVIMENTACOES_ENDPOINTS } from './Routes/index.js';
import { TIPO_MOVIMENTACAO_OPTIONS, YES_NO_FILTER_OPTIONS } from './constants.js';
import Include from './include.js';

const EMPTY_FILTERS = { id: '', historico: '', caixa_id: '', tp_movimentacao: '', conciliado: '', estornado: '', dt_inicio: '', dt_fim: '', ordem: '' };
const LABELS = {
    id: 'Código',
    historico: 'Histórico',
    caixa_id: 'Caixa',
    tp_movimentacao: 'Tipo',
    conciliado: 'Conciliado',
    estornado: 'Estornado',
    dt_inicio: 'De',
    dt_fim: 'Até',
    ordem: 'Ordem',
    referencia: 'Origem',
    referencia_id: 'Cód. origem',
    sub_referencia: 'Sub-origem',
    sub_referencia_id: 'Cód. sub-origem',
};

/**
 * Extrato de movimentações financeiras (padrão Crud — veja src/Components/FormaPagamento).
 * Somente leitura: as movimentações nascem das baixas/estornos.
 *
 * Pode ser aberta a partir de outras telas com `defaultFilters`, ex.:
 *   <MovimentacoesFinanceiras defaultFilters={{ caixa_id }} />
 *   <MovimentacoesFinanceiras defaultFilters={{ sub_referencia: 'conta_receber_items', sub_referencia_id }} />
 */
const MovimentacoesFinanceiras = ({ ignoreTableActions, callBakSelectedItem, defaultFilters }) => {
    const caixas = useOptionsList(CAIXA_ENDPOINTS.all);
    const list = useCrudList({ fetchAll: MOVIMENTACOES_ENDPOINTS.all, perPage: RECORD_NUMBER_PER_REQUEST });
    const filtersState = useCrudFilters({ list, emptyFilters: EMPTY_FILTERS, labels: LABELS, defaultFilters, mapFilters: periodToApi });

    useErrorAlert(list.error);

    const fields = [
        { name: 'id', label: 'Código', md: '2' },
        { name: 'historico', label: 'Histórico', md: '4' },
        { name: 'caixa_id', label: 'Caixa', type: 'select', md: '3', options: toOptions(caixas.list, { placeholder: 'Todos' }) },
        { name: 'tp_movimentacao', label: 'Tipo', type: 'select', md: '3', options: TIPO_MOVIMENTACAO_OPTIONS },
        { name: 'dt_inicio', label: 'De', type: 'date', md: '2' },
        { name: 'dt_fim', label: 'Até', type: 'date', md: '2' },
        { name: 'conciliado', label: 'Conciliado', type: 'select', md: '2', options: YES_NO_FILTER_OPTIONS },
        { name: 'estornado', label: 'Estornado', type: 'select', md: '2', options: YES_NO_FILTER_OPTIONS },
        {
            name: 'ordem',
            label: 'Classificar',
            type: 'select',
            md: '2',
            options: [
                { label: 'Selecione...', value: '' },
                { label: 'Mais recentes', value: 'id-desc' },
                { label: 'Mais antigas', value: 'id-asc' },
            ],
        },
    ];

    return (
        <CrudPage
            title="Movimentações financeiras"
            breadcrumbs={[{ label: 'Financeiro' }]}
            fields={fields}
            filtersState={filtersState}
            mobileSearchField="historico"
            mobileSearchPlaceholder="Pesquisar histórico..."
            hideHeader={Boolean(callBakSelectedItem || defaultFilters)}
        >
            <Include
                list={list}
                ignoreTableActions={ignoreTableActions}
                onSelect={callBakSelectedItem ? (row) => callBakSelectedItem(row.id) : undefined}
            />
        </CrudPage>
    );
};

export default MovimentacoesFinanceiras;
