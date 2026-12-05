import React from 'react';
import { RECORD_NUMBER_PER_REQUEST } from '../../api/endpoints/geral.js';
import useErrorAlert from '../../Hooks/useErrorAlert.js';
import { CrudPage, useCrudList, useCrudFilters } from '../Crud/index.js';
import { CONTAS_PAGAR_ITEM_ENDPOINTS } from './Routes/index.js';
import { STATUS_ITEM_OPTIONS, TIPO_PERIODO_ITEM_OPTIONS, periodoItemToApi } from './constants.js';
import Include from './include.js';

const FIELDS = [
    { name: 'id', label: 'Código', md: '2' },
    { name: 'conta_pagar_id', label: 'Cód. conta a pagar', md: '2' },
    { name: 'name_pessoa', label: 'Fornecedor', md: '4' },
    { name: 'status', label: 'Situação', type: 'select', md: '2', options: STATUS_ITEM_OPTIONS },
    { name: 'historico', label: 'Descrição', md: '4' },
    { name: 'tp_periodo', label: 'Período por', type: 'select', md: '2', options: TIPO_PERIODO_ITEM_OPTIONS },
    { name: 'dt_inicio', label: 'De', type: 'date', md: '2' },
    { name: 'dt_fim', label: 'Até', type: 'date', md: '2' },
];

const EMPTY_FILTERS = { id: '', conta_pagar_id: '', name_pessoa: '', status: '', historico: '', tp_periodo: 'dtBaixa', dt_inicio: '', dt_fim: '' };
const LABELS = {
    id: 'Código',
    conta_pagar_id: 'Conta a pagar',
    name_pessoa: 'Fornecedor',
    pessoa_id: 'Cód. fornecedor',
    status: 'Situação',
    historico: 'Descrição',
    tp_periodo: 'Período por',
    dt_inicio: 'De',
    dt_fim: 'Até',
};

/**
 * Pagamentos do contas a pagar (padrão Crud — veja src/Components/FormaPagamento).
 * Os pagamentos nascem da baixa do contas a pagar; aqui se baixa (programados), estorna e consulta.
 *
 * Aberta a partir do contas a pagar com <ContasPagarItem defaultFilters={{ conta_pagar_id }} />.
 */
const ContasPagarItem = ({ ignoreTableActions, callBakSelectedItem, defaultFilters }) => {
    const list = useCrudList({ fetchAll: CONTAS_PAGAR_ITEM_ENDPOINTS.all, perPage: RECORD_NUMBER_PER_REQUEST });
    const filtersState = useCrudFilters({ list, emptyFilters: EMPTY_FILTERS, labels: LABELS, defaultFilters, mapFilters: periodoItemToApi });

    useErrorAlert(list.error);

    return (
        <CrudPage
            title="Pagamentos (contas a pagar)"
            breadcrumbs={[{ label: 'Financeiro' }]}
            fields={FIELDS}
            filtersState={filtersState}
            mobileSearchField="name_pessoa"
            mobileSearchPlaceholder="Pesquisar fornecedor..."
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

export default ContasPagarItem;
