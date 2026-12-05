import React from 'react';
import { CrudList, StatusBadge } from '../Crud/index.js';
import { FORMAT_DATA_PT_BR } from '../../functions/index.js';
import { tipoAtendimentoLabel, prioridadeLabel, statusAtendimentoLabel, isAtendimentoEncerrado, valorTotalAtendimento } from './constants.js';
import Cancelar from './Cancelar/index.js';
import Concluir from './Concluir/index.js';
import GerarCobranca from './GerarCobranca/index.js';
import EmitirAtestado from '../Atestados/EmitirDoAtendimento.js';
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
    const [action, setAction] = React.useState(null); // { type, id, row?, atendimento?, valor? }

    const canEdit = dataUser?.type !== 'external';
    const close = () => setAction(null);

    const getActions = (row) => [
        canEdit && !isAtendimentoEncerrado(row.status) && { label: 'Concluir atendimento', acao: () => setAction({ type: 'concluir', id: row.id, row }) },
        canEdit && row.status === 'finalizado' && { label: 'Cobrança / receber', acao: () => setAction({ type: 'cobranca', atendimento: row }) },
        canEdit && !isAtendimentoEncerrado(row.status) && { label: 'Editar', acao: () => setAction({ type: 'editar', id: row.id }) },
        { label: 'Visualizar', acao: () => setAction({ type: 'visualizar', id: row.id }) },
        canEdit && row.status !== 'cancelado' && { label: 'Emitir atestado', acao: () => setAction({ type: 'atestado', atendimento: row }) },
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
            {action?.type === 'concluir' && (
                <Concluir
                    id={action.id}
                    onClose={() => setAction((prev) => (prev?.type === 'concluir' ? null : prev))}
                    onSaved={({ record, gerarCobranca, values }) => {
                        list.reload();
                        if (!gerarCobranca) return;
                        setAction({
                            type: 'cobranca',
                            atendimento: { ...action.row, ...record, ...values, status: 'finalizado' },
                            valor: valorTotalAtendimento(values),
                        });
                    }}
                />
            )}
            {action?.type === 'cobranca' && <GerarCobranca atendimento={action.atendimento} valor={action.valor} onClose={close} />}
            {action?.type === 'atestado' && <EmitirAtestado atendimento={action.atendimento} onClose={close} />}
        </>
    );
};

export default Include;
