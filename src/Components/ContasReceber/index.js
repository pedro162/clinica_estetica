import React from 'react';
import { RECORD_NUMBER_PER_REQUEST } from '../../api/endpoints/geral.js';
import useErrorAlert from '../../Hooks/useErrorAlert.js';
import { CrudPage, useCrudList, useCrudFilters } from '../Crud/index.js';
import { CONTAS_RECEBER_ENDPOINTS } from './Routes/index.js';
import { STATUS_CONTA_RECEBER_OPTIONS, VENCIDO_OPTIONS, TIPO_PERIODO_OPTIONS, periodoExercicioToApi } from './constants.js';
import Cadastrar from './Cadastrar/index.js';
import Include from './include.js';

const FIELDS = [
    { name: 'id', label: 'Código', md: '2' },
    { name: 'name_pessoa', label: 'Cliente', md: '4' },
    { name: 'status', label: 'Situação', type: 'select', md: '3', options: STATUS_CONTA_RECEBER_OPTIONS },
    { name: 'vencido', label: 'Vencimento', type: 'select', md: '3', options: VENCIDO_OPTIONS },
    { name: 'tp_periodo', label: 'Período por', type: 'select', md: '2', options: TIPO_PERIODO_OPTIONS },
    { name: 'dt_inicio', label: 'De', type: 'date', md: '2' },
    { name: 'dt_fim', label: 'Até', type: 'date', md: '2' },
    {
        name: 'ordem',
        label: 'Classificar',
        type: 'select',
        md: '2',
        options: [
            { label: 'Selecione...', value: '' },
            { label: 'Mais recentes', value: 'id-desc' },
            { label: 'Mais antigos', value: 'id-asc' },
        ],
    },
];

const EMPTY_FILTERS = { id: '', name_pessoa: '', status: '', vencido: '', tp_periodo: 'vencimento', dt_inicio: '', dt_fim: '', ordem: '' };
const LABELS = {
    id: 'Código',
    name_pessoa: 'Cliente',
    pessoa_name: 'Cliente',
    pessoa_id: 'Cód. cliente',
    status: 'Situação',
    vencido: 'Vencidos',
    tp_periodo: 'Período por',
    dt_inicio: 'De',
    dt_fim: 'Até',
    ordem: 'Ordem',
    referencia: 'Origem',
    referencia_id: 'Cód. origem',
    filial_id: 'Filial',
};

/**
 * Tela de contas a receber (padrão Crud — veja src/Components/FormaPagamento).
 *
 * Pode ser aberta a partir de outras telas com `defaultFilters`, ex.:
 *   <ContasReceber defaultFilters={{ referencia: 'ordem_servicos', referencia_id }} />
 */
const ContasReceber = ({ ignoreTableActions, callBakSelectedItem, defaultFilters }) => {
    const [cadastrar, setCadastrar] = React.useState(false);
    const list = useCrudList({ fetchAll: CONTAS_RECEBER_ENDPOINTS.all, perPage: RECORD_NUMBER_PER_REQUEST });
    const filtersState = useCrudFilters({ list, emptyFilters: EMPTY_FILTERS, labels: LABELS, defaultFilters, mapFilters: periodoExercicioToApi });
    const embedded = Boolean(callBakSelectedItem || defaultFilters);

    useErrorAlert(list.error);

    return (
        <CrudPage
            title="Contas a receber"
            breadcrumbs={[{ label: 'Financeiro' }]}
            fields={FIELDS}
            filtersState={filtersState}
            mobileSearchField="name_pessoa"
            mobileSearchPlaceholder="Pesquisar cliente..."
            onCadastrar={embedded ? undefined : () => setCadastrar(true)}
            cadastrarLabel="Conta a receber"
            hideHeader={embedded}
        >
            <Include
                list={list}
                ignoreTableActions={ignoreTableActions}
                onSelect={callBakSelectedItem ? (row) => callBakSelectedItem(row.id) : undefined}
            />

            {cadastrar && <Cadastrar onClose={() => setCadastrar(false)} onSaved={list.reload} />}
        </CrudPage>
    );
};

export default ContasReceber;
