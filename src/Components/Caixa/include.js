import React from 'react';
import { CrudList } from '../Crud/index.js';
import { FORMAT_MONEY } from '../../functions/index.js';
import { yesNo } from '../../functions/apiData.js';
import Modal from '../Utils/Modal/index.js';
import MovimentacoesFinanceiras from '../MovimentacoesFinanceiras/index.js';
import { tipoCaixaLabel, statusAberturaLabel, statusBloqueioLabel } from './constants.js';
import { UserContex } from '../../Context/UserContex.js';
import Atualizar from './Atualizar/index.js';
import Visualizar from './Visualizar/index.js';

const COLUMNS = [
    { label: 'Código', key: 'id', mobile: false },
    { label: 'Nome', key: 'name', mobile: false },
    { label: 'Tipo', render: (row) => tipoCaixaLabel(row.type) },
    { label: 'Filial', key: 'filial_id', mobile: false },
    { label: 'Saldo', render: (row) => FORMAT_MONEY(row.vrSaldo) },
    { label: 'Valor mínimo', render: (row) => FORMAT_MONEY(row.vrMin), mobile: false },
    { label: 'Valor máximo', render: (row) => FORMAT_MONEY(row.vrMax), mobile: false },
    { label: 'Abertura', render: (row) => statusAberturaLabel(row.status_abertura) },
    { label: 'Bloqueio', render: (row) => statusBloqueioLabel(row.status_bloqueio) },
    { label: 'Aceita transferência', render: (row) => yesNo(row.aceita_transferencia), mobile: false },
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
        { label: 'Movimentações', acao: () => setAction({ type: 'movimentacoes', id: row.id, row }) },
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
            
            {action?.type === 'visualizar' && <Visualizar id={action.id} onClose={close} />}
            {action?.type === 'movimentacoes' && (
                <Modal show={true} size="xl" title={`Movimentações do caixa ${action.row.name}`} showHide={close} noBtnConcluir={true} labelCanelar="Fechar">
                    <MovimentacoesFinanceiras defaultFilters={{ caixa_id: action.id }} />
                </Modal>
            )}
        </>
    );
};

export default Include;
