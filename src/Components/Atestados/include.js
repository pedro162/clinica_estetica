import React from 'react';
import { CrudList, StatusBadge } from '../Crud/index.js';
import { FORMAT_DATA_PT_BR } from '../../functions/index.js';
import { getRecord } from '../../functions/apiData.js';
import { UserContex } from '../../Context/UserContex.js';
import { tipoAtestadoLabel, statusAtestadoLabel, periodoHorario } from './constants.js';
import Atualizar from './Atualizar/index.js';
import Imprimir from './Imprimir/index.js';
import Cancelar from './Cancelar/index.js';

const COLUMNS = [
    { label: 'Nº', render: (row) => `A${row.id}`, mobile: false },
    { label: 'Cliente', render: (row) => row.pessoa?.name, mobile: false, minWidth: '160px' },
    { label: 'Tipo', render: (row) => tipoAtestadoLabel(row.tipo) },
    { label: 'Atendimento', render: (row) => `${FORMAT_DATA_PT_BR(row.dt_atendimento)}${periodoHorario(row).replace(/^, /, ' ')}` },
    { label: 'Afastamento', render: (row) => (row.dias_afastamento ? `${row.dias_afastamento} dia(s)` : '-'), mobile: false },
    { label: 'Profissional', render: (row) => row.profissional?.pessoa?.name, mobile: false },
    { label: 'Situação', render: (row) => <StatusBadge value={row.status} tone={row.status === 'emitido' ? 'success' : 'danger'} label={statusAtestadoLabel(row.status)} /> },
    { label: 'Emitido em', render: (row) => FORMAT_DATA_PT_BR(row.created_at), mobile: false },
];

/**
 * Listagem + modais de ação.
 * `list` é o retorno de useCrudList() do componente pai; `action`/`setAction` ficam no
 * pai para que o atestado recém-emitido abra direto na visualização.
 */
const Include = ({ list, ignoreTableActions, onSelect, action, setAction }) => {
    const { dataUser } = React.useContext(UserContex);
    const canEdit = dataUser?.type !== 'external';
    const close = () => setAction(null);

    const getActions = (row) => [
        { label: 'Visualizar / imprimir / enviar', acao: () => setAction({ type: 'imprimir', id: row.id }) },
        canEdit && row.status === 'emitido' && { label: 'Editar', acao: () => setAction({ type: 'editar', id: row.id }) },
        canEdit && row.status === 'emitido' && { label: 'Cancelar atestado', acao: () => setAction({ type: 'cancelar', id: row.id }) },
    ].filter(Boolean);

    return (
        <>
            <CrudList
                columns={COLUMNS}
                list={list}
                getActions={getActions}
                mobileTitle={(row) => `A${row.id} - ${row.pessoa?.name ?? ''}`}
                ignoreTableActions={ignoreTableActions}
                onSelect={onSelect}
            />

            {action?.type === 'imprimir' && (
                <Imprimir id={action.id} onClose={close} onEdit={canEdit ? (id) => setAction({ type: 'editar', id }) : undefined} />
            )}
            {action?.type === 'editar' && (
                <Atualizar
                    id={action.id}
                    onClose={() => setAction((prev) => (prev?.type === 'editar' ? null : prev))}
                    onSaved={(json) => {
                        list.reload();
                        setAction({ type: 'imprimir', id: getRecord(json)?.id ?? action.id });
                    }}
                />
            )}
            {action?.type === 'cancelar' && <Cancelar id={action.id} onClose={close} onSaved={list.reload} />}
        </>
    );
};

export default Include;
