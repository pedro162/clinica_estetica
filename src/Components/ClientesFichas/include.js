import React from 'react';
import { CrudList } from '../Crud/index.js';
import { FORMAT_DATA_PT_BR } from '../../functions/index.js';
import { yesNo } from '../../functions/apiData.js';
import { UserContex } from '../../Context/UserContex.js';
import Atualizar from './Atualizar/index.js';
import Visualizar from './Visualizar/index.js';
import Imprimir from './Imprimir/index.js';

const COLUMNS = [
    { label: 'Código', key: 'id', mobile: false },
    { label: 'Cliente', key: 'name', mobile: false },
    { label: 'Ficha', key: 'name_form' },
    { label: 'Profissional', key: 'name_profissional' },
    { label: 'Filial', key: 'name_filial', mobile: false },
    { label: 'Sigilosa', render: (row) => yesNo(row.sigiloso) },
    { label: 'Status', key: 'status' },
    { label: 'Criado em', render: (row) => FORMAT_DATA_PT_BR(row.created_at) },
];

/**
 * Listagem + modais de ação.
 * `list` é o retorno de useCrudList() do componente pai.
 */
const Include = ({ list, ignoreTableActions, onSelect }) => {
    const { dataUser } = React.useContext(UserContex);
    const [action, setAction] = React.useState(null); // { type, id }

    const canEdit = dataUser?.type !== 'external';
    const close = () => setAction(null);

    const getActions = (row) => [
        canEdit && { label: 'Editar', acao: () => setAction({ type: 'editar', id: row.id }) },
        { label: 'Visualizar', acao: () => setAction({ type: 'visualizar', id: row.id }) },
        { label: 'Imprimir / baixar PDF', acao: () => setAction({ type: 'imprimir', id: row.id }) },
    ].filter(Boolean);

    return (
        <>
            <CrudList
                columns={COLUMNS}
                list={list}
                getActions={getActions}
                mobileTitle={(row) => `${row.id} - ${row.name}`}
                ignoreTableActions={ignoreTableActions}
                onSelect={onSelect}
            />

            {action?.type === 'editar' && <Atualizar id={action.id} onClose={close} onSaved={list.reload} />}
            {action?.type === 'visualizar' && (
                <Visualizar
                    id={action.id}
                    onClose={close}
                    onEdit={canEdit ? (id) => setAction({ type: 'editar', id }) : undefined}
                />
            )}
            {action?.type === 'imprimir' && <Imprimir id={action.id} onClose={close} />}
        </>
    );
};

export default Include;
