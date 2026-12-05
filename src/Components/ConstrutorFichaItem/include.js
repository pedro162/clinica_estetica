import React from 'react';
import { CrudList } from '../Crud/index.js';
import { tipoItemLabel } from './constants.js';
import { UserContex } from '../../Context/UserContex.js';
import Atualizar from './Atualizar/index.js';
import Excluir from './Excluir/index.js';
import Visualizar from './Visualizar/index.js';

const COLUMNS = [
    { label: 'Código', key: 'id', mobile: false },
    { label: 'Pergunta', key: 'label', mobile: false },
    { label: 'Chave', key: 'name' },
    { label: 'Tipo', render: (row) => tipoItemLabel(row.type) },
    { label: 'Grupo', render: (row) => row.name_form ?? row.formulario_grupo_id },
    { label: 'Opções', key: 'options', mobile: false },
    { label: 'Valor padrão', key: 'default_value', mobile: false },
    { label: 'Linha', key: 'nr_linha', mobile: false },
    { label: 'Coluna', key: 'nr_coluna', mobile: false },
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
    ].filter(Boolean);

    return (
        <>
            <CrudList
                columns={COLUMNS}
                list={list}
                getActions={getActions}
                mobileTitle={(row) => `${row.id} - ${row.label}`}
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
