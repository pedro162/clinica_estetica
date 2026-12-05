import React from 'react';
import { CrudFormModal } from '../../Crud/index.js';
import { CONTAS_PAGAR_ENDPOINTS } from '../Routes/index.js';
import FormContasPagar from '../FormContasPagar/index.js';

const Atualizar = ({ id, onClose, onSaved }) => (
    <CrudFormModal
        title={`Atualizar conta a pagar nº ${id}`}
        id={id}
        fetchOne={CONTAS_PAGAR_ENDPOINTS.one}
        form={FormContasPagar}
        onClose={onClose}
        onSaved={onSaved}
    />
);

export default Atualizar;
