import React from 'react';
import { CrudFormModal } from '../../Crud/index.js';
import { CONTAS_PAGAR_ITEM_ENDPOINTS } from '../Routes/index.js';
import FormContasPagarItem from '../FormContasPagarItem/index.js';

const Atualizar = ({ id, onClose, onSaved }) => (
    <CrudFormModal
        title={`Atualizar pagamento nº ${id}`}
        id={id}
        fetchOne={CONTAS_PAGAR_ITEM_ENDPOINTS.one}
        form={FormContasPagarItem}
        onClose={onClose}
        onSaved={onSaved}
    />
);

export default Atualizar;
