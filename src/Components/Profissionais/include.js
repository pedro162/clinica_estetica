import React from 'react';
import { CrudList } from '../Crud/index.js';
import Modal from '../Utils/Modal/index.js';
import Home from '../Home/index.js';
import { UserContex } from '../../Context/UserContex.js';
import Atualizar from './Atualizar/index.js';
import Visualizar from './Visualizar/index.js';

const COLUMNS = [
    { label: 'Código', key: 'id', mobile: false },
    { label: 'Nome', key: 'name_pessoa', mobile: false },
    { label: 'Nome complementar', key: 'name_opcional' },
    { label: 'CPF / CNPJ', key: 'documento' },
    { label: 'E-mail', key: 'email' },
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
        { label: 'Agenda', acao: () => setAction({ type: 'agenda', id: row.id, row }) },
    ].filter(Boolean);

    return (
        <>
            <CrudList
                columns={COLUMNS}
                list={list}
                getActions={getActions}
                mobileTitle={(row) => `${row.id} - ${row.name_pessoa}`}
                ignoreTableActions={ignoreTableActions}
                onSelect={onSelect}
            />

            {action?.type === 'editar' && <Atualizar id={action.id} onClose={close} onSaved={list.reload} />}
            
            {action?.type === 'visualizar' && <Visualizar id={action.id} onClose={close} />}
            {action?.type === 'agenda' && (
                <Modal show={true} size="xl" title={`Agenda de ${action.row.name_pessoa}`} showHide={close} noBtnConcluir={true} labelCanelar="Fechar">
                    <Home defaultFilters={{ ...action.row, referencia_id: action.id, referencia: 'profissionals' }} />
                </Modal>
            )}
        </>
    );
};

export default Include;
