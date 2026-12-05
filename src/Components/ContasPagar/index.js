import React from 'react';
import { RECORD_NUMBER_PER_REQUEST } from '../../api/endpoints/geral.js';
import useErrorAlert from '../../Hooks/useErrorAlert.js';
import { CrudPage, useCrudList, useCrudFilters } from '../Crud/index.js';
import { CONTAS_PAGAR_ENDPOINTS } from './Routes/index.js';
import {
    STATUS_CONTA_PAGAR_OPTIONS, CATEGORIA_FILTER_OPTIONS, VENCIDO_OPTIONS, TIPO_PERIODO_OPTIONS, periodoExercicioToApi,
} from './constants.js';
import Cadastrar from './Cadastrar/index.js';
import Include from './include.js';

const FIELDS = [
    { name: 'id', label: 'Código', md: '2' },
    { name: 'name_pessoa', label: 'Fornecedor', md: '4' },
    { name: 'descricao', label: 'Descrição', md: '3' },
    { name: 'documento', label: 'Documento', md: '3' },
    { name: 'categoria', label: 'Categoria', type: 'select', md: '3', options: CATEGORIA_FILTER_OPTIONS },
    { name: 'status', label: 'Situação', type: 'select', md: '3', options: STATUS_CONTA_PAGAR_OPTIONS },
    { name: 'vencido', label: 'Vencimento', type: 'select', md: '3', options: VENCIDO_OPTIONS },
    { name: 'tp_periodo', label: 'Período por', type: 'select', md: '3', options: TIPO_PERIODO_OPTIONS },
    { name: 'dt_inicio', label: 'De', type: 'date', md: '2' },
    { name: 'dt_fim', label: 'Até', type: 'date', md: '2' },
    {
        name: 'ordem',
        label: 'Classificar',
        type: 'select',
        md: '2',
        options: [
            { label: 'Selecione...', value: '' },
            { label: 'Vencimento mais próximo', value: 'dtVencimento-asc' },
            { label: 'Vencimento mais distante', value: 'dtVencimento-desc' },
            { label: 'Mais recentes', value: 'id-desc' },
            { label: 'Mais antigos', value: 'id-asc' },
        ],
    },
];

const EMPTY_FILTERS = {
    id: '', name_pessoa: '', descricao: '', documento: '', categoria: '', status: '', vencido: '',
    tp_periodo: 'vencimento', dt_inicio: '', dt_fim: '', ordem: '',
};

const LABELS = {
    id: 'Código',
    name_pessoa: 'Fornecedor',
    pessoa_id: 'Cód. fornecedor',
    descricao: 'Descrição',
    documento: 'Documento',
    categoria: 'Categoria',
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
 * Tela de contas a pagar (padrão Crud — veja src/Components/FormaPagamento).
 *
 * Pode ser aberta a partir de outras telas com `defaultFilters`, ex.:
 *   <ContasPagar defaultFilters={{ id }} />
 */
const ContasPagar = ({ ignoreTableActions, callBakSelectedItem, defaultFilters }) => {
    const [cadastrar, setCadastrar] = React.useState(false);
    const list = useCrudList({ fetchAll: CONTAS_PAGAR_ENDPOINTS.all, perPage: RECORD_NUMBER_PER_REQUEST });
    const filtersState = useCrudFilters({ list, emptyFilters: EMPTY_FILTERS, labels: LABELS, defaultFilters, mapFilters: periodoExercicioToApi });
    const embedded = Boolean(callBakSelectedItem || defaultFilters);

    useErrorAlert(list.error);

    return (
        <CrudPage
            title="Contas a pagar"
            breadcrumbs={[{ label: 'Financeiro' }]}
            fields={FIELDS}
            filtersState={filtersState}
            mobileSearchField="name_pessoa"
            mobileSearchPlaceholder="Pesquisar fornecedor..."
            onCadastrar={embedded ? undefined : () => setCadastrar(true)}
            cadastrarLabel="Conta a pagar"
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

export default ContasPagar;
