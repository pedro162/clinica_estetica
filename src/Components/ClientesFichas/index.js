import React from 'react';
import { RECORD_NUMBER_PER_REQUEST } from '../../api/endpoints/geral.js';
import useErrorAlert from '../../Hooks/useErrorAlert.js';
import { CrudPage, useCrudList, useCrudFilters } from '../Crud/index.js';
import { CLIENTES_FICHAS_ENDPOINTS } from './Routes/index.js';
import Cadastrar from './Cadastrar/index.js';
import Include from './include.js';
import { YES_NO_OPTIONS } from '../../functions/apiData.js';

const FIELDS = [
    { name: 'id', label: 'Código', md: '2' },
    { name: 'name_pessoa', label: 'Cliente', md: '3' },
    { name: 'name_form', label: 'Ficha', md: '3' },
    { name: 'sigiloso', label: 'Sigilosa', type: 'select', md: '2', options: YES_NO_OPTIONS },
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

const EMPTY_FILTERS = { id: '', name_pessoa: '', name_form: '', sigiloso: '', ordem: '' };
const LABELS = { id: 'Código', name_pessoa: 'Cliente', name_form: 'Ficha', sigiloso: 'Sigilosa', pessoa_id: 'Cód. cliente', ordem: 'Ordem' };

/**
 * Tela de fichas de clientes (padrão Crud — veja src/Components/FormaPagamento).
 * Também funciona como seletor em modal (callBakSelectedItem), usado pelos campos de busca.
 */
const ClientesFichas = ({ ignoreTableActions, callBakSelectedItem, defaultFilters }) => {
    const [cadastrar, setCadastrar] = React.useState(false);
    const list = useCrudList({ fetchAll: CLIENTES_FICHAS_ENDPOINTS.all, perPage: RECORD_NUMBER_PER_REQUEST });
    const filtersState = useCrudFilters({ list, emptyFilters: EMPTY_FILTERS, labels: LABELS, defaultFilters });

    const embedded = Boolean(callBakSelectedItem || defaultFilters);

    useErrorAlert(list.error);

    return (
        <CrudPage
            title="Fichas de clientes"
            breadcrumbs={[]}
            fields={FIELDS}
            filtersState={filtersState}
            mobileSearchField="name_pessoa"
            mobileSearchPlaceholder="Pesquisar cliente..."
            onCadastrar={() => setCadastrar(true)}
            cadastrarLabel="Nova ficha"
            hideHeader={embedded}
        >
            <Include
                list={list}
                ignoreTableActions={ignoreTableActions}
                onSelect={callBakSelectedItem ? (row) => callBakSelectedItem(row.id) : undefined}
            />

            {cadastrar && (
                <Cadastrar
                    initialValues={defaultFilters?.pessoa_id ? { pessoa_id: defaultFilters.pessoa_id } : undefined}
                    onClose={() => setCadastrar(false)}
                    onSaved={list.reload}
                />
            )}
        </CrudPage>
    );
};

export default ClientesFichas;
