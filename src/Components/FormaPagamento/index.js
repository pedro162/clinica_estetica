import React from 'react';
import { RECORD_NUMBER_PER_REQUEST } from '../../api/endpoints/geral.js';
import useErrorAlert from '../../Hooks/useErrorAlert.js';
import { CrudPage, useCrudList, useCrudFilters } from '../Crud/index.js';
import { FORMA_PAGAMENTO_ENDPOINTS } from './Routes/index.js';
import Cadastrar from './Cadastrar/index.js';
import Include from './include.js';

const FIELDS = [
    { name: 'id', label: 'Código', md: '2' },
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

const EMPTY_FILTERS = { id: '', name: '', ordem: '' };
const LABELS = { id: 'Código', name: 'Nome', ordem: 'Ordem' };

/**
 * Tela de formas de pagamento.
 * Referência do padrão de CRUD da aplicação:
 *   index.js            -> filtros + listagem (CrudPage, useCrudList, useCrudFilters)
 *   include.js          -> colunas da listagem + modais de ação
 *   Routes/             -> endpoints da API do módulo
 *   Form<Modulo>/       -> formulário Formik (FormField + useCrudSubmit)
 *   Cadastrar/Atualizar -> CrudFormModal
 *   Visualizar/         -> CrudDetailsModal + details.js (DetailsList)
 *   Excluir/            -> CrudDeleteModal
 */
const FormaPagamento = ({ ignoreTableActions, callBakSelectedItem, defaultFilters }) => {
    const [cadastrar, setCadastrar] = React.useState(false);
    const list = useCrudList({ fetchAll: FORMA_PAGAMENTO_ENDPOINTS.all, perPage: RECORD_NUMBER_PER_REQUEST });
    const filtersState = useCrudFilters({ list, emptyFilters: EMPTY_FILTERS, labels: LABELS, defaultFilters });

    useErrorAlert(list.error);

    return (
        <CrudPage
            title="Formas de pagamento"
            breadcrumbs={[{ label: 'Configurações', to: '/configuracoes/sistema' }]}
            fields={FIELDS}
            filtersState={filtersState}
            mobileSearchPlaceholder="Pesquisar forma de pagamento..."
            onCadastrar={() => setCadastrar(true)}
            cadastrarLabel="Forma de pagamento"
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

export default FormaPagamento;
