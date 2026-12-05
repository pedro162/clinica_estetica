import React from 'react';
import { RECORD_NUMBER_PER_REQUEST } from '../../api/endpoints/geral.js';
import useErrorAlert from '../../Hooks/useErrorAlert.js';
import { CrudPage, useCrudList, useCrudFilters } from '../Crud/index.js';
import { CONSTRUTOR_FICHA_ITEM_ENDPOINTS } from './Routes/index.js';
import Include from './include.js';

const FIELDS = [
    { name: 'formulario_grupo_id', label: 'Cód. grupo', md: '2' },
    { name: 'name', label: 'Chave', md: '4' },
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

const EMPTY_FILTERS = { formulario_grupo_id: '', name: '', ordem: '' };
const LABELS = { formulario_grupo_id: 'Cód. grupo', name: 'Chave', ordem: 'Ordem' };

/**
 * Tela de itens de ficha (padrão Crud — veja src/Components/FormaPagamento).
 * Também funciona como seletor em modal (callBakSelectedItem), usado pelos campos de busca.
 */
const ConstrutorFichaItem = ({ ignoreTableActions, callBakSelectedItem, defaultFilters }) => {
    const list = useCrudList({ fetchAll: CONSTRUTOR_FICHA_ITEM_ENDPOINTS.all, perPage: RECORD_NUMBER_PER_REQUEST });
    const filtersState = useCrudFilters({ list, emptyFilters: EMPTY_FILTERS, labels: LABELS, defaultFilters });

    useErrorAlert(list.error);

    return (
        <CrudPage
            title="Itens de ficha"
            breadcrumbs={[{ label: 'Configurações', to: '/configuracoes/sistema' }].concat([{ label: 'Construtor de fichas', to: '/configuracoes/construtor/ficha' }])}
            fields={FIELDS}
            filtersState={filtersState}
            mobileSearchField="name"
            mobileSearchPlaceholder="Pesquisar item..."
            
            cadastrarLabel="Item da ficha"
            hideHeader={Boolean(callBakSelectedItem)}
        >
            <Include
                list={list}
                ignoreTableActions={ignoreTableActions}
                onSelect={callBakSelectedItem ? (row) => callBakSelectedItem(row.id) : undefined}
            />

            
        </CrudPage>
    );
};

export default ConstrutorFichaItem;
