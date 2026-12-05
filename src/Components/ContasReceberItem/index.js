import React from 'react';
import { RECORD_NUMBER_PER_REQUEST } from '../../api/endpoints/geral.js';
import useErrorAlert from '../../Hooks/useErrorAlert.js';
import { CrudPage, useCrudList, useCrudFilters } from '../Crud/index.js';
import { CONTAS_RECEBER_ITEM_ENDPOINTS } from './Routes/index.js';
import { STATUS_ITEM_OPTIONS, TIPO_PERIODO_ITEM_OPTIONS, periodoItemToApi } from './constants.js';
import Include from './include.js';

const FIELDS = [
    { name: 'id', label: 'Código', md: '2' },
    { name: 'conta_receber_id', label: 'Cód. conta a receber', md: '2' },
    { name: 'name_pessoa', label: 'Cliente', md: '4' },
    { name: 'status', label: 'Situação', type: 'select', md: '2', options: STATUS_ITEM_OPTIONS },
    { name: 'historico', label: 'Descrição', md: '4' },
    { name: 'tp_periodo', label: 'Período por', type: 'select', md: '2', options: TIPO_PERIODO_ITEM_OPTIONS },
    { name: 'dt_inicio', label: 'De', type: 'date', md: '2' },
    { name: 'dt_fim', label: 'Até', type: 'date', md: '2' },
];

const EMPTY_FILTERS = { id: '', conta_receber_id: '', name_pessoa: '', status: '', historico: '', tp_periodo: 'dtBaixa', dt_inicio: '', dt_fim: '' };
const LABELS = {
    id: 'Código',
    conta_receber_id: 'Conta a receber',
    name_pessoa: 'Cliente',
    pessoa_id: 'Cód. cliente',
    status: 'Situação',
    historico: 'Descrição',
    tp_periodo: 'Período por',
    dt_inicio: 'De',
    dt_fim: 'Até',
};

/**
 * Parcelas e baixas do contas a receber (padrão Crud — veja src/Components/FormaPagamento).
 * As parcelas nascem do lançamento/baixa do contas a receber; aqui se baixa, estorna e consulta.
 *
 * Aberta a partir do contas a receber com <ContasReceberItem defaultFilters={{ conta_receber_id }} />.
 */
const ContasReceberItem = ({ ignoreTableActions, callBakSelectedItem, defaultFilters }) => {
    const list = useCrudList({ fetchAll: CONTAS_RECEBER_ITEM_ENDPOINTS.all, perPage: RECORD_NUMBER_PER_REQUEST });
    const filtersState = useCrudFilters({ list, emptyFilters: EMPTY_FILTERS, labels: LABELS, defaultFilters, mapFilters: periodoItemToApi });

    useErrorAlert(list.error);

    return (
        <CrudPage
            title="Contas a receber analítico"
            breadcrumbs={[{ label: 'Financeiro' }]}
            fields={FIELDS}
            filtersState={filtersState}
            mobileSearchField="name_pessoa"
            mobileSearchPlaceholder="Pesquisar cliente..."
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

export default ContasReceberItem;
