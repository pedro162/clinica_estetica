import React from 'react';
import { CrudList, StatusBadge } from '../Crud/index.js';
import { FORMAT_DATA_PT_BR, FORMAT_MONEY } from '../../functions/index.js';
import Modal from '../Utils/Modal/index.js';
import MovimentacoesFinanceiras from '../MovimentacoesFinanceiras/index.js';
import { UserContex } from '../../Context/UserContex.js';
import { statusItemLabel, fornecedorDoItem } from './constants.js';
import Atualizar from './Atualizar/index.js';
import Visualizar from './Visualizar/index.js';
import Baixar from './Baixar/index.js';
import Estornar from './Estornar/index.js';
import Excluir from './Excluir/index.js';
import Recibo from '../ContasPagar/Recibo/index.js';

const COLUMNS = [
    { label: 'Código', key: 'id', mobile: false },
    { label: 'Conta a pagar', key: 'conta_pagar_id' },
    { label: 'Fornecedor', render: fornecedorDoItem, mobile: false, minWidth: '160px' },
    { label: 'Situação', render: (row) => <StatusBadge value={row.status} label={statusItemLabel(row.status)} /> },
    { label: 'Forma', render: (row) => row.forma_pagamento?.name, mobile: false },
    { label: 'Caixa', render: (row) => row.caixa?.name, mobile: false },
    { label: 'Valor', render: (row) => FORMAT_MONEY(row.vrLiquido) },
    { label: 'Pago', render: (row) => FORMAT_MONEY(row.vrPago) },
    { label: 'Previsto', render: (row) => FORMAT_DATA_PT_BR(row.dtPagamento), mobile: false },
    { label: 'Baixa', render: (row) => FORMAT_DATA_PT_BR(row.dtBaixa) },
    { label: 'Descrição', key: 'descricao', mobile: false },
];

/**
 * Listagem + modais de ação.
 * `list` é o retorno de useCrudList() do componente pai.
 */
const Include = ({ list, ignoreTableActions, onSelect }) => {
    const { dataUser } = React.useContext(UserContex);
    const [action, setAction] = React.useState(null); // { type, id, contaPagarId? }

    const canEdit = dataUser?.type !== 'external';
    const close = () => setAction(null);

    const getActions = (row) => [
        canEdit && row.status === 'aberto' && { label: 'Baixar', acao: () => setAction({ type: 'baixar', id: row.id }) },
        canEdit && row.status === 'pago' && { label: 'Estornar', acao: () => setAction({ type: 'estornar', id: row.id }) },
        canEdit && ['aberto', 'pago'].includes(row.status) && { label: 'Editar', acao: () => setAction({ type: 'editar', id: row.id }) },
        { label: 'Visualizar', acao: () => setAction({ type: 'visualizar', id: row.id }) },
        row.status === 'pago' && Number(row.vrPago) > 0 && { label: 'Recibo', acao: () => setAction({ type: 'recibo', id: row.id, contaPagarId: row.conta_pagar_id }) },
        { label: 'Movimentações', acao: () => setAction({ type: 'movimentacoes', id: row.id }) },
        canEdit && row.status === 'aberto' && { label: 'Excluir', acao: () => setAction({ type: 'excluir', id: row.id }) },
    ].filter(Boolean);

    return (
        <>
            <CrudList
                columns={COLUMNS}
                list={list}
                getActions={getActions}
                mobileTitle={(row) => `${row.id} - ${fornecedorDoItem(row)}`}
                ignoreTableActions={ignoreTableActions}
                onSelect={onSelect}
            />

            {action?.type === 'editar' && <Atualizar id={action.id} onClose={close} onSaved={list.reload} />}
            {action?.type === 'visualizar' && <Visualizar id={action.id} onClose={close} />}
            {action?.type === 'baixar' && <Baixar id={action.id} onClose={close} onSaved={list.reload} />}
            {action?.type === 'estornar' && <Estornar id={action.id} onClose={close} onSaved={list.reload} />}
            {action?.type === 'recibo' && <Recibo contaPagarId={action.contaPagarId} itemId={action.id} onClose={close} />}
            {action?.type === 'excluir' && <Excluir id={action.id} onClose={close} onDeleted={list.reload} />}
            {action?.type === 'movimentacoes' && (
                <Modal show={true} size="xl" title={`Movimentações do pagamento nº ${action.id}`} showHide={close} noBtnConcluir={true} labelCanelar="Fechar">
                    <MovimentacoesFinanceiras defaultFilters={{ sub_referencia: 'conta_pagar_items', sub_referencia_id: action.id }} />
                </Modal>
            )}
        </>
    );
};

export default Include;
