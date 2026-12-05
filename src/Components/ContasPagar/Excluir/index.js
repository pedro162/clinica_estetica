import React from 'react';
import { CrudDeleteModal } from '../../Crud/index.js';
import { CONTAS_PAGAR_ENDPOINTS } from '../Routes/index.js';
import Details from '../Visualizar/details.js';

/** Somente contas abertas e sem pagamentos podem ser excluídas (a API confirma a regra). */
const Excluir = ({ id, onClose, onDeleted }) => (
    <CrudDeleteModal
        title="Excluir conta a pagar"
        id={id}
        fetchOne={CONTAS_PAGAR_ENDPOINTS.one}
        destroy={CONTAS_PAGAR_ENDPOINTS.destroy}
        details={Details}
        onClose={onClose}
        onDeleted={onDeleted}
    />
);

export default Excluir;
