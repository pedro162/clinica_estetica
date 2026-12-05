import React from 'react';
import { RECORD_NUMBER_PER_REQUEST } from '../../api/endpoints/geral.js';
import useErrorAlert from '../../Hooks/useErrorAlert.js';
import { CrudPage, useCrudList, useCrudFilters } from '../Crud/index.js';
import { FILIAL_ENDPOINTS } from './Routes/index.js';
import Cadastrar from './Cadastrar/index.js';
import Include from './include.js';

const FIELDS = [
    { name: 'id', label: 'Código', md: '2' },
    { name: 'pessoa_id', label: 'Cód. pessoa', md: '2' },
    { name: 'name', label: 'Nome', md: '4' },
];

const EMPTY_FILTERS = { id: '', pessoa_id: '', name: '' };
const LABELS = { id: 'Código', pessoa_id: 'Cód. pessoa', name: 'Nome' };

/**
 * Tela de filiais (padrão Crud — veja src/Components/FormaPagamento).
 * Também funciona como seletor em modal (callBakSelectedItem), usado pelos campos de busca.
 */
const Filial = ({ ignoreTableActions, callBakSelectedItem, defaultFilters }) => {
    const [cadastrar, setCadastrar] = React.useState(false);
    const list = useCrudList({ fetchAll: FILIAL_ENDPOINTS.all, perPage: RECORD_NUMBER_PER_REQUEST });
    const filtersState = useCrudFilters({ list, emptyFilters: EMPTY_FILTERS, labels: LABELS, defaultFilters });

    useErrorAlert(list.error);

    return (
        <CrudPage
            title="Filiais"
            breadcrumbs={[{ label: 'Configurações', to: '/configuracoes/sistema' }]}
            fields={FIELDS}
            filtersState={filtersState}
            mobileSearchField="name"
            mobileSearchPlaceholder="Pesquisar filial..."
            onCadastrar={() => setCadastrar(true)}
            cadastrarLabel="Filial"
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

export default Filial;
