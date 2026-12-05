import React from 'react';
import { CrudList, StatusBadge } from '../Crud/index.js';
import { FORMAT_DATA_PT_BR } from '../../functions/index.js';
import { tipoAtendimentoLabel, prioridadeLabel, statusAtendimentoLabel, isAtendimentoEncerrado } from './constants.js';
import Cancelar from './Cancelar/index.js';
import { UserContex } from '../../Context/UserContex.js';
import Atualizar from './Atualizar/index.js';
import Visualizar from './Visualizar/index.js';

const COLUMNS = [
    { label: 'Código', key: 'id', mobile: false },
    { label: 'Cliente', key: 'name_pessoa', mobile: false },
    { label: 'Profissional', key: 'name_profissional' },
    { label: 'Tipo', render: (row) => tipoAtendimentoLabel(row.tipo) },
    { label: 'Data', render: (row) => `${FORMAT_DATA_PT_BR(row.dt_inicio)} ${row.hr_inicio ? String(row.hr_inicio).slice(0, 5) : ''}` },
    { label: 'Prioridade', render: (row) => prioridadeLabel(row.prioridade) },
    { label: 'Status', render: (row) => <StatusBadge value={row.status} label={statusAtendimentoLabel(row.status)} /> },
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
        canEdit && !isAtendimentoEncerrado(row.status) && { label: 'Cancelar', acao: () => setAction({ type: 'cancelar', id: row.id }) },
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
            {action?.type === 'cancelar' && <Cancelar id={action.id} onClose={close} onSaved={list.reload} />}
        </>
    );
};

export default Include;
