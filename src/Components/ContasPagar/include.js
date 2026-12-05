import React from 'react';
import { CrudList, StatusBadge } from '../Crud/index.js';
import { FORMAT_DATA_PT_BR, FORMAT_MONEY } from '../../functions/index.js';
import Modal from '../Utils/Modal/index.js';
import ContasPagarItem from '../ContasPagarItem/index.js';
import { UserContex } from '../../Context/UserContex.js';
import {
    statusContaPagarLabel, categoriaLabel, saldoAberto, podeBaixar, podeEditar, temPagamento, estaVencida,
} from './constants.js';
import Atualizar from './Atualizar/index.js';
import Visualizar from './Visualizar/index.js';
import Baixar from './Baixar/index.js';
import Excluir from './Excluir/index.js';
import Recibo from './Recibo/index.js';

/** Conta aberta e vencida aparece como "Vencida" para chamar atenção na lista. */
const Situacao = ({ row }) => (estaVencida(row)
    ? <StatusBadge value="vencida" tone="danger" label="Vencida" />
    : <StatusBadge value={row.status} label={statusContaPagarLabel(row.status)} />);

const COLUMNS = [
    { label: 'Código', key: 'id', mobile: false },
    { label: 'Fornecedor', key: 'name', mobile: false, minWidth: '160px' },
    { label: 'Descrição', key: 'descricao', mobile: false, minWidth: '160px' },
    { label: 'Categoria', render: (row) => categoriaLabel(row.categoria) },
    { label: 'Filial', key: 'name_filial', mobile: false },
    { label: 'Situação', render: (row) => <Situacao row={row} /> },
    { label: 'Valor', render: (row) => FORMAT_MONEY(row.vrLiquido) },
    { label: 'Pago', render: (row) => FORMAT_MONEY(row.vrPago), mobile: false },
    { label: 'Em aberto', render: (row) => FORMAT_MONEY(saldoAberto(row)) },
    { label: 'Vencimento', render: (row) => FORMAT_DATA_PT_BR(row.dtVencimento) },
];

/**
 * Listagem + modais de ação.
 * `list` é o retorno de useCrudList() do componente pai.
 */
const Include = ({ list, ignoreTableActions, onSelect }) => {
    const { dataUser } = React.useContext(UserContex);
    const [action, setAction] = React.useState(null); // { type, id, row }

    const canEdit = dataUser?.type !== 'external';
    const close = () => setAction(null);

    const getActions = (row) => [
        canEdit && podeBaixar(row) && { label: 'Pagar (baixar)', acao: () => setAction({ type: 'baixar', id: row.id }) },
        canEdit && podeEditar(row) && { label: 'Editar', acao: () => setAction({ type: 'editar', id: row.id }) },
        { label: 'Visualizar', acao: () => setAction({ type: 'visualizar', id: row.id }) },
        temPagamento(row) && { label: 'Recibo de pagamento', acao: () => setAction({ type: 'recibo', id: row.id }) },
        {
            label: temPagamento(row) ? 'Pagamentos (estornar)' : 'Pagamentos',
            acao: () => setAction({ type: 'pagamentos', id: row.id, row }),
        },
        canEdit && podeEditar(row) && { label: 'Excluir', acao: () => setAction({ type: 'excluir', id: row.id }) },
    ].filter(Boolean);

    return (
        <>
            <CrudList
                columns={COLUMNS}
                list={list}
                getActions={getActions}
                mobileTitle={(row) => `${row.id} - ${row.name ?? ''}`}
                ignoreTableActions={ignoreTableActions}
                onSelect={onSelect}
            />

            {action?.type === 'editar' && <Atualizar id={action.id} onClose={close} onSaved={list.reload} />}
            {action?.type === 'visualizar' && <Visualizar id={action.id} onClose={close} />}
            {action?.type === 'baixar' && (
                <Baixar
                    id={action.id}
                    // Após o pagamento o recibo abre em seguida (o fechamento do modal não deve apagá-lo).
                    onClose={() => setAction((prev) => (prev?.type === 'baixar' ? null : prev))}
                    onSaved={() => {
                        list.reload();
                        setAction({ type: 'recibo', id: action.id });
                    }}
                />
            )}
            {action?.type === 'recibo' && <Recibo contaPagarId={action.id} onClose={close} />}
            {action?.type === 'excluir' && <Excluir id={action.id} onClose={close} onDeleted={list.reload} />}
            {action?.type === 'pagamentos' && (
                <Modal
                    show={true}
                    size="xl"
                    title={`Pagamentos da conta a pagar nº ${action.id}${action.row?.name ? ` - ${action.row.name}` : ''}`}
                    showHide={() => { close(); list.reload(); }}
                    noBtnConcluir={true}
                    labelCanelar="Fechar"
                >
                    <ContasPagarItem defaultFilters={{ conta_pagar_id: action.id }} />
                </Modal>
            )}
        </>
    );
};

export default Include;
