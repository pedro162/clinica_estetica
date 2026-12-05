import React from 'react';
import { RECORD_NUMBER_PER_REQUEST } from '../../api/endpoints/geral.js';
import useErrorAlert from '../../Hooks/useErrorAlert.js';
import { CrudPage, useCrudList, useCrudFilters } from '../Crud/index.js';
import { CAIXA_ENDPOINTS } from './Routes/index.js';
import Cadastrar from './Cadastrar/index.js';
import Include from './include.js';

const FIELDS = [
    { name: 'caixa_id', label: 'Código', md: '2' },
    { name: 'name_caixa', label: 'Nome', md: '4' },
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

const EMPTY_FILTERS = { caixa_id: '', name_caixa: '', ordem: '' };
const LABELS = { caixa_id: 'Código', name_caixa: 'Nome', ordem: 'Ordem' };

/**
 * Tela de caixas (padrão Crud — veja src/Components/FormaPagamento).
 * Também funciona como seletor em modal (callBakSelectedItem), usado pelos campos de busca.
 */
const Caixa = ({ ignoreTableActions, callBakSelectedItem, defaultFilters }) => {
    const [cadastrar, setCadastrar] = React.useState(false);
    const list = useCrudList({ fetchAll: CAIXA_ENDPOINTS.all, perPage: RECORD_NUMBER_PER_REQUEST });
    const filtersState = useCrudFilters({ list, emptyFilters: EMPTY_FILTERS, labels: LABELS, defaultFilters });

    useErrorAlert(list.error);

    return (
        <CrudPage
            title="Caixas"
            breadcrumbs={[{ label: 'Financeiro' }]}
            fields={FIELDS}
            filtersState={filtersState}
            mobileSearchField="name_caixa"
            mobileSearchPlaceholder="Pesquisar caixa..."
            onCadastrar={() => setCadastrar(true)}
            cadastrarLabel="Caixa"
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

export default Caixa;
