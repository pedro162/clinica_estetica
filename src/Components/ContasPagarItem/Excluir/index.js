import React from 'react';
import { CrudDeleteModal } from '../../Crud/index.js';
import { CONTAS_PAGAR_ITEM_ENDPOINTS } from '../Routes/index.js';
import Details from '../Visualizar/details.js';

/** Somente pagamentos programados (ainda não baixados) podem ser excluídos. */
const Excluir = ({ id, onClose, onDeleted }) => (
    <CrudDeleteModal
        title="Excluir pagamento programado"
        id={id}
        fetchOne={CONTAS_PAGAR_ITEM_ENDPOINTS.one}
        destroy={CONTAS_PAGAR_ITEM_ENDPOINTS.destroy}
        details={Details}
        onClose={onClose}
        onDeleted={onDeleted}
    />
);

export default Excluir;
