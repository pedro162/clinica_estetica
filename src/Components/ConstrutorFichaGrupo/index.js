import React from 'react';
import { RECORD_NUMBER_PER_REQUEST } from '../../api/endpoints/geral.js';
import useErrorAlert from '../../Hooks/useErrorAlert.js';
import { CrudPage, useCrudList, useCrudFilters } from '../Crud/index.js';
import { CONSTRUTOR_FICHA_GRUPO_ENDPOINTS } from './Routes/index.js';
import Include from './include.js';

const FIELDS = [
    { name: 'formulario_id', label: 'Cód. ficha', md: '2' },
    { name: 'name', label: 'Nome', md: '4' },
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

const EMPTY_FILTERS = { formulario_id: '', name: '', ordem: '' };
const LABELS = { formulario_id: 'Cód. ficha', name: 'Nome', ordem: 'Ordem' };

/**
 * Tela de grupos de ficha (padrão Crud — veja src/Components/FormaPagamento).
 * Também funciona como seletor em modal (callBakSelectedItem), usado pelos campos de busca.
 */
const ConstrutorFichaGrupo = ({ ignoreTableActions, callBakSelectedItem, defaultFilters }) => {
    const list = useCrudList({ fetchAll: CONSTRUTOR_FICHA_GRUPO_ENDPOINTS.all, perPage: RECORD_NUMBER_PER_REQUEST });
    const filtersState = useCrudFilters({ list, emptyFilters: EMPTY_FILTERS, labels: LABELS, defaultFilters });

    useErrorAlert(list.error);

    return (
        <CrudPage
            title="Grupos de ficha"
            breadcrumbs={[{ label: 'Configurações', to: '/configuracoes/sistema' }].concat([{ label: 'Construtor de fichas', to: '/configuracoes/construtor/ficha' }])}
            fields={FIELDS}
            filtersState={filtersState}
            mobileSearchField="name"
            mobileSearchPlaceholder="Pesquisar grupo..."
            
            cadastrarLabel="Grupo da ficha"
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

export default ConstrutorFichaGrupo;
