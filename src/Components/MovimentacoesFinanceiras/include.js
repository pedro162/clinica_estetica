import React from 'react';
import { CrudList } from '../Crud/index.js';
import { FORMAT_DATA_PT_BR, FORMAT_MONEY } from '../../functions/index.js';
import { yesNo } from '../../functions/apiData.js';
import { valorSe } from './constants.js';
import Visualizar from './Visualizar/index.js';
import Origem from './Origem/index.js';

const COLUMNS = [
    { label: 'Código', key: 'id', mobile: false },
    { label: 'Data', render: (row) => FORMAT_DATA_PT_BR(row.created_at) },
    { label: 'Caixa', render: (row) => row.caixa_name ?? row.caixa_id },
    { label: 'Histórico', key: 'historico', mobile: false, minWidth: '220px' },
    { label: 'Débito', render: (row) => valorSe(row, 'negativa') },
    { label: 'Crédito', render: (row) => valorSe(row, 'positiva') },
    { label: 'Saldo', render: (row) => FORMAT_MONEY(row.vr_saldo) },
    { label: 'Conciliado', render: (row) => yesNo(row.conciliado), mobile: false },
    { label: 'Estornado', render: (row) => yesNo(row.estornado) },
];

/**
 * Listagem + modais de ação.
 * `list` é o retorno de useCrudList() do componente pai.
 */
const Include = ({ list, ignoreTableActions, onSelect }) => {
    const [action, setAction] = React.useState(null); // { type, id }
    const close = () => setAction(null);

    const getActions = (row) => [
        { label: 'Detalhes', acao: () => setAction({ type: 'visualizar', id: row.id }) },
        row.referencia && { label: 'Origem', acao: () => setAction({ type: 'origem', id: row.id }) },
    ].filter(Boolean);

    return (
        <>
            <CrudList
                columns={COLUMNS}
                list={list}
                getActions={getActions}
                mobileTitle={(row) => `${row.id} - ${row.historico ?? ''}`}
                ignoreTableActions={ignoreTableActions}
                onSelect={onSelect}
            />

            {action?.type === 'visualizar' && <Visualizar id={action.id} onClose={close} />}
            {action?.type === 'origem' && <Origem id={action.id} onClose={close} />}
        </>
    );
};

export default Include;
