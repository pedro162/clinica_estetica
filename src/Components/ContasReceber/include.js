import React from 'react';
import { CrudList, StatusBadge } from '../Crud/index.js';
import { FORMAT_DATA_PT_BR, FORMAT_MONEY } from '../../functions/index.js';
import Modal from '../Utils/Modal/index.js';
import ContasReceberItem from '../ContasReceberItem/index.js';
import { UserContex } from '../../Context/UserContex.js';
import { statusContaReceberLabel, saldoAberto, podeBaixar, temRecebimento } from './constants.js';
import Atualizar from './Atualizar/index.js';
import Visualizar from './Visualizar/index.js';
import Baixar from './Baixar/index.js';
import Recibo from './Recibo/index.js';

const COLUMNS = [
    { label: 'Código', key: 'id', mobile: false },
    { label: 'Cliente', key: 'name', mobile: false, minWidth: '160px' },
    { label: 'Filial', key: 'name_filial', mobile: false },
    { label: 'Situação', render: (row) => <StatusBadge value={row.status} label={statusContaReceberLabel(row.status)} /> },
    { label: 'Cobrança', render: (row) => row.name_cob_tp ?? row.cdCobrancaTipo, mobile: false },
    { label: 'Valor', render: (row) => FORMAT_MONEY(row.vrLiquido) },
    { label: 'Pago', render: (row) => FORMAT_MONEY(row.vrPago), mobile: false },
    { label: 'Em aberto', render: (row) => FORMAT_MONEY(saldoAberto(row)) },
    { label: 'Vencimento', render: (row) => FORMAT_DATA_PT_BR(row.dtVencimento) },
    { label: 'Origem', key: 'dsReferencia', mobile: false },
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
        canEdit && podeBaixar(row) && { label: 'Receber (baixar)', acao: () => setAction({ type: 'baixar', id: row.id }) },
        canEdit && row.status === 'aberto' && Number(row.vrPago) <= 0 && { label: 'Editar', acao: () => setAction({ type: 'editar', id: row.id }) },
        { label: 'Visualizar', acao: () => setAction({ type: 'visualizar', id: row.id }) },
        temRecebimento(row) && { label: 'Recibo de pagamento', acao: () => setAction({ type: 'recibo', id: row.id }) },
        {
            label: temRecebimento(row) ? 'Parcelas e baixas (estornar)' : 'Parcelas e baixas',
            acao: () => setAction({ type: 'parcelas', id: row.id, row }),
        },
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
                    // Após a baixa o recibo abre em seguida (o fechamento do modal não deve apagá-lo).
                    onClose={() => setAction((prev) => (prev?.type === 'baixar' ? null : prev))}
                    onSaved={() => {
                        list.reload();
                        setAction({ type: 'recibo', id: action.id });
                    }}
                />
            )}
            {action?.type === 'recibo' && <Recibo contaReceberId={action.id} onClose={close} />}
            {action?.type === 'parcelas' && (
                <Modal
                    show={true}
                    size="xl"
                    title={`Parcelas e baixas do contas a receber nº ${action.id}${action.row?.name ? ` - ${action.row.name}` : ''}`}
                    showHide={() => { close(); list.reload(); }}
                    noBtnConcluir={true}
                    labelCanelar="Fechar"
                >
                    <ContasReceberItem defaultFilters={{ conta_receber_id: action.id }} />
                </Modal>
            )}
        </>
    );
};

export default Include;
