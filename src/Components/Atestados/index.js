import React from 'react';
import { RECORD_NUMBER_PER_REQUEST } from '../../api/endpoints/geral.js';
import useErrorAlert from '../../Hooks/useErrorAlert.js';
import { getRecord } from '../../functions/apiData.js';
import { CrudPage, useCrudList, useCrudFilters } from '../Crud/index.js';
import { ATESTADOS_ENDPOINTS } from './Routes/index.js';
import { TIPO_ATESTADO_FILTER_OPTIONS, STATUS_ATESTADO_OPTIONS, periodoAtestadoToApi } from './constants.js';
import Cadastrar from './Cadastrar/index.js';
import Include from './include.js';

const FIELDS = [
    { name: 'id', label: 'Nº', md: '2' },
    { name: 'name_pessoa', label: 'Cliente', md: '4' },
    { name: 'tipo', label: 'Tipo', type: 'select', md: '3', options: TIPO_ATESTADO_FILTER_OPTIONS },
    { name: 'status', label: 'Situação', type: 'select', md: '3', options: STATUS_ATESTADO_OPTIONS },
    { name: 'dt_inicio', label: 'Atendimento de', type: 'date', md: '3' },
    { name: 'dt_fim', label: 'Até', type: 'date', md: '3' },
    {
        name: 'ordem',
        label: 'Classificar',
        type: 'select',
        md: '3',
        options: [
            { label: 'Mais recentes', value: 'id-desc' },
            { label: 'Mais antigos', value: 'id-asc' },
            { label: 'Data do atendimento', value: 'dt_atendimento-desc' },
        ],
    },
];

const EMPTY_FILTERS = { id: '', name_pessoa: '', tipo: '', status: '', dt_inicio: '', dt_fim: '', ordem: 'id-desc' };
const LABELS = {
    id: 'Nº', name_pessoa: 'Cliente', tipo: 'Tipo', status: 'Situação', dt_inicio: 'De', dt_fim: 'Até', ordem: 'Ordem',
    pessoa_id: 'Cód. cliente', atendimento_id: 'Atendimento', profissional_id: 'Profissional',
};

/**
 * Atestados e declarações (comparecimento, afastamento, acompanhante, aptidão...).
 * Emite, reimprime, envia por WhatsApp/e-mail e cancela, mantendo o histórico.
 *
 * Embutido: <Atestados defaultFilters={{ pessoa_id }} /> ou {{ atendimento_id }}.
 */
const Atestados = ({ ignoreTableActions, callBakSelectedItem, defaultFilters, cadastrarInitialValues, cadastrarDisplayValues }) => {
    const [cadastrar, setCadastrar] = React.useState(false);
    const [action, setAction] = React.useState(null);
    const list = useCrudList({ fetchAll: ATESTADOS_ENDPOINTS.all, perPage: RECORD_NUMBER_PER_REQUEST });
    const filtersState = useCrudFilters({ list, emptyFilters: EMPTY_FILTERS, labels: LABELS, defaultFilters, mapFilters: periodoAtestadoToApi });
    const embedded = Boolean(callBakSelectedItem || defaultFilters);

    useErrorAlert(list.error);

    return (
        <CrudPage
            title="Atestados"
            breadcrumbs={[{ label: 'Clientes' }]}
            fields={FIELDS}
            filtersState={filtersState}
            mobileSearchField="name_pessoa"
            mobileSearchPlaceholder="Pesquisar cliente..."
            onCadastrar={() => setCadastrar(true)}
            cadastrarLabel="Emitir atestado"
            hideHeader={embedded}
        >
            <Include
                list={list}
                ignoreTableActions={ignoreTableActions}
                onSelect={callBakSelectedItem ? (row) => callBakSelectedItem(row.id) : undefined}
                action={action}
                setAction={setAction}
            />

            {cadastrar && (
                <Cadastrar
                    initialValues={{ ...(cadastrarInitialValues || {}) }}
                    displayValues={cadastrarDisplayValues}
                    onClose={() => setCadastrar(false)}
                    onSaved={(json) => {
                        list.reload();
                        // Abre o atestado emitido para imprimir/enviar.
                        const id = getRecord(json)?.id;
                        if (id) setAction({ type: 'imprimir', id });
                    }}
                />
            )}
        </CrudPage>
    );
};

export default Atestados;
