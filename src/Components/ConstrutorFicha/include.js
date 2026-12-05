import React from 'react';
import { CrudList } from '../Crud/index.js';
import { FORMAT_DATA_PT_BR } from '../../functions/index.js';
import Modal from '../Utils/Modal/index.js';
import ConstrutorFichaGrupo from '../ConstrutorFichaGrupo/index.js';
import { UserContex } from '../../Context/UserContex.js';
import Atualizar from './Atualizar/index.js';
import Excluir from './Excluir/index.js';
import Visualizar from './Visualizar/index.js';

const COLUMNS = [
    { label: 'Código', key: 'id', mobile: false },
    { label: 'Nome', key: 'name', mobile: false },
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
        canEdit && { label: 'Excluir', acao: () => setAction({ type: 'excluir', id: row.id }) },
        { label: 'Visualizar', acao: () => setAction({ type: 'visualizar', id: row.id }) },
        { label: 'Grupos', acao: () => setAction({ type: 'grupos', id: row.id, row }) },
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
            {action?.type === 'excluir' && <Excluir id={action.id} onClose={close} onDeleted={list.reload} />}
            {action?.type === 'visualizar' && <Visualizar id={action.id} onClose={close} />}
            {action?.type === 'grupos' && (
                <Modal show={true} size="xl" title={`Grupos da ficha ${action.row.name}`} showHide={close} noBtnConcluir={true} labelCanelar="Fechar">
                    <ConstrutorFichaGrupo defaultFilters={{ formulario_id: action.id }} />
                </Modal>
            )}
        </>
    );
};

export default Include;
