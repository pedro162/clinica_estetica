import React from 'react';
import { RECORD_NUMBER_PER_REQUEST } from '../../api/endpoints/geral.js';
import useErrorAlert from '../../Hooks/useErrorAlert.js';
import { CrudPage, useCrudList, useCrudFilters, periodToApi } from '../Crud/index.js';
import { CONSULTA_ENDPOINTS } from './Routes/index.js';
import Cadastrar from './Cadastrar/index.js';
import CadastroExterno from './Externo/CadastroExterno.js';
import { UserContex } from '../../Context/UserContex.js';
import Include from './include.js';
import { STATUS_ATENDIMENTO_OPTIONS } from './constants.js';

const FIELDS = [
    { name: 'id', label: 'Código', md: '2' },
    { name: 'name_pessoa', label: 'Cliente', md: '3' },
    { name: 'name_profissional', label: 'Profissional', md: '3' },
    { name: 'status', label: 'Status', type: 'select', md: '2', options: STATUS_ATENDIMENTO_OPTIONS },
    { name: 'dt_inicio', label: 'De', type: 'date', md: '2' },
    { name: 'dt_fim', label: 'Até', type: 'date', md: '2' },
    {
        name: 'ordem',
        label: 'Classificar',
        type: 'select',
        md: '2',
        options: [
            { label: 'Selecione...', value: '' },
            { label: 'Código (crescente)', value: 'id-asc' },
            { label: 'Código (decrescente)', value: 'id-desc' },
        ],
    },
];

const EMPTY_FILTERS = { id: '', name_pessoa: '', name_profissional: '', status: '', dt_inicio: '', dt_fim: '', ordem: '' };
const LABELS = { id: 'Código', name_pessoa: 'Cliente', name_profissional: 'Profissional', status: 'Status', dt_inicio: 'De', dt_fim: 'Até', pessoa_id: 'Cód. cliente', profissional_id: 'Cód. profissional', ordem: 'Ordem' };

/**
 * Tela de atendimentos (padrão Crud — veja src/Components/FormaPagamento).
 * Também funciona como seletor em modal (callBakSelectedItem), usado pelos campos de busca.
 */
const Consulta = ({ ignoreTableActions, callBakSelectedItem, defaultFilters }) => {
    const { dataUser } = React.useContext(UserContex);
    const [cadastrar, setCadastrar] = React.useState(false);
    const isExternal = dataUser?.type === 'external';
    const list = useCrudList({ fetchAll: CONSULTA_ENDPOINTS.all, perPage: RECORD_NUMBER_PER_REQUEST });
    const filtersState = useCrudFilters({ list, emptyFilters: EMPTY_FILTERS, labels: LABELS, defaultFilters, mapFilters: periodToApi });

    useErrorAlert(list.error);

    return (
        <CrudPage
            title="Atendimentos"
            breadcrumbs={[]}
            fields={FIELDS}
            filtersState={filtersState}
            mobileSearchField="name_pessoa"
            mobileSearchPlaceholder="Pesquisar cliente..."
            onCadastrar={() => setCadastrar(true)}
            cadastrarLabel="Novo atendimento"
            hideHeader={Boolean(callBakSelectedItem)}
        >
            <Include
                list={list}
                ignoreTableActions={ignoreTableActions}
                onSelect={callBakSelectedItem ? (row) => callBakSelectedItem(row.id) : undefined}
            />

            {cadastrar && !isExternal && <Cadastrar onClose={() => setCadastrar(false)} onSaved={list.reload} />}

            {/* Usuários externos (clientes) agendam pelo fluxo simplificado */}
            {cadastrar && isExternal && (
                <CadastroExterno
                    cadastrarConsulta={true}
                    setCadastrarConsulta={() => setCadastrar(false)}
                    atualizarConsulta={false}
                    setAtualizarConsulta={() => null}
                    idConsulta={null}
                    setIdConsulta={() => null}
                    callback={list.reload}
                />
            )}
        </CrudPage>
    );
};

export default Consulta;
