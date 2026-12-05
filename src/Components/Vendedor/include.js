import React from 'react';
import { CrudList } from '../Crud/index.js';
import { FORMAT_DATA_PT_BR, FORMAT_MONEY } from '../../functions/index.js';
import { yesNo } from '../../functions/apiData.js';
import { situacaoLabel, filialName } from './constants.js';
import { UserContex } from '../../Context/UserContex.js';
import Atualizar from './Atualizar/index.js';
import Excluir from './Excluir/index.js';
import Visualizar from './Visualizar/index.js';

const COLUMNS = [
    { label: 'Código', key: 'id', mobile: false },
    { label: 'Nome', render: (row) => row.pessoa?.name, mobile: false },
    { label: 'Filial', render: (row) => filialName(row) },
    { label: 'Meta positivação', key: 'metaPositivacao', mobile: false },
    { label: 'Meta faturamento', render: (row) => FORMAT_MONEY(row.metaFaturamento) },
    { label: 'Meta margem (%)', key: 'metaMargem', mobile: false },
    { label: 'Situação', render: (row) => situacaoLabel(row.situacao) },
    { label: 'Vê outros vendedores', render: (row) => yesNo(row.acessaTodosRcas), mobile: false },
    { label: 'Criado em', render: (row) => FORMAT_DATA_PT_BR(row.created_at), mobile: false },
];

/**
 * Listagem + modais de ação (editar, excluir, visualizar).
 * `list` é o retorno de useCrudList() do componente pai.
 */
const Include = ({ list, ignoreTableActions, onSelect }) => {
    const { dataUser } = React.useContext(UserContex);
    const [action, setAction] = React.useState(null); // { type, id }

    const canEdit = dataUser?.type !== 'external';
    const close = () => setAction(null);

    const getActions = (row) => [
        canEdit && { label: 'Editar', acao: () => setAction({ type: 'editar', id: row.id }) },
        canEdit && { label: 'Excluir', acao: () => setAction({ type: 'excluir', id: row.id }) },
        { label: 'Visualizar', acao: () => setAction({ type: 'visualizar', id: row.id }) },
    ].filter(Boolean);

    return (
        <>
            <CrudList
                columns={COLUMNS}
                list={list}
                getActions={getActions}
                mobileTitle={(row) => `${row.id} - ${row.pessoa?.name ?? ''}`}
                ignoreTableActions={ignoreTableActions}
                onSelect={onSelect}
            />

            {action?.type === 'editar' && <Atualizar id={action.id} onClose={close} onSaved={list.reload} />}
            {action?.type === 'excluir' && <Excluir id={action.id} onClose={close} onDeleted={list.reload} />}
            {action?.type === 'visualizar' && <Visualizar id={action.id} onClose={close} />}
        </>
    );
};

export default Include;
