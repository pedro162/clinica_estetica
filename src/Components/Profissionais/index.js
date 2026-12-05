import React from 'react';
import { RECORD_NUMBER_PER_REQUEST } from '../../api/endpoints/geral.js';
import useErrorAlert from '../../Hooks/useErrorAlert.js';
import { CrudPage, useCrudList, useCrudFilters } from '../Crud/index.js';
import { PROFISSIONAIS_ENDPOINTS } from './Routes/index.js';
import Cadastrar from './Cadastrar/index.js';
import Include from './include.js';

const FIELDS = [
    { name: 'id', label: 'Código', md: '2' },
    { name: 'pessoa_id', label: 'Cód. pessoa', md: '2' },
    { name: 'name_pessoa', label: 'Nome', md: '4' },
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

const EMPTY_FILTERS = { id: '', pessoa_id: '', name_pessoa: '', ordem: '' };
const LABELS = { id: 'Código', pessoa_id: 'Cód. pessoa', name_pessoa: 'Nome', ordem: 'Ordem' };

/**
 * Tela de profissionais (padrão Crud — veja src/Components/FormaPagamento).
 * Também funciona como seletor em modal (callBakSelectedItem), usado pelos campos de busca.
 */
const Profissionais = ({ ignoreTableActions, callBakSelectedItem, defaultFilters }) => {
    const [cadastrar, setCadastrar] = React.useState(false);
    const list = useCrudList({ fetchAll: PROFISSIONAIS_ENDPOINTS.all, perPage: RECORD_NUMBER_PER_REQUEST });
    const filtersState = useCrudFilters({ list, emptyFilters: EMPTY_FILTERS, labels: LABELS, defaultFilters });

    useErrorAlert(list.error);

    return (
        <CrudPage
            title="Profissionais"
            breadcrumbs={[]}
            fields={FIELDS}
            filtersState={filtersState}
            mobileSearchField="name_pessoa"
            mobileSearchPlaceholder="Pesquisar profissional..."
            onCadastrar={() => setCadastrar(true)}
            cadastrarLabel="Profissional"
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

export default Profissionais;
