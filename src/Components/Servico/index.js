import React from 'react';
import { RECORD_NUMBER_PER_REQUEST } from '../../api/endpoints/geral.js';
import useErrorAlert from '../../Hooks/useErrorAlert.js';
import { CrudPage, useCrudList, useCrudFilters } from '../Crud/index.js';
import { SERVICO_ENDPOINTS } from './Routes/index.js';
import Cadastrar from './Cadastrar/index.js';
import Include from './include.js';

const FIELDS = [
    { name: 'id', label: 'Código', md: '2' },
    { name: 'name', label: 'Nome', md: '4' },
    { name: 'vr_min', label: 'Valor mínimo', type: 'number', md: '2' },
    { name: 'vr_max', label: 'Valor máximo', type: 'number', md: '2' },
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

const EMPTY_FILTERS = { id: '', name: '', vr_min: '', vr_max: '', ordem: '' };
const LABELS = { id: 'Código', name: 'Nome', vr_min: 'Valor mínimo', vr_max: 'Valor máximo', ordem: 'Ordem' };

/**
 * Tela de serviços (padrão Crud — veja src/Components/FormaPagamento).
 * Também funciona como seletor em modal (callBakSelectedItem), usado pelos campos de busca.
 */
const Servico = ({ ignoreTableActions, callBakSelectedItem, defaultFilters }) => {
    const [cadastrar, setCadastrar] = React.useState(false);
    const list = useCrudList({ fetchAll: SERVICO_ENDPOINTS.all, perPage: RECORD_NUMBER_PER_REQUEST });
    const filtersState = useCrudFilters({ list, emptyFilters: EMPTY_FILTERS, labels: LABELS, defaultFilters });

    useErrorAlert(list.error);

    return (
        <CrudPage
            title="Serviços"
            breadcrumbs={[]}
            fields={FIELDS}
            filtersState={filtersState}
            mobileSearchField="name"
            mobileSearchPlaceholder="Pesquisar serviço..."
            onCadastrar={() => setCadastrar(true)}
            cadastrarLabel="Serviço"
            hideHeader={Boolean(callBakSelectedItem)}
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

export default Servico;
