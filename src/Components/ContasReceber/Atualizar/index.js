import React from 'react';
import { CrudFormModal } from '../../Crud/index.js';
import { CONTAS_RECEBER_ENDPOINTS } from '../Routes/index.js';
import FormContasReceber from '../FormContasReceber/index.js';

const Atualizar = ({ id, onClose, onSaved }) => (
    <CrudFormModal
        title={`Atualizar conta a receber nº ${id}`}
        id={id}
        fetchOne={CONTAS_RECEBER_ENDPOINTS.one}
        form={FormContasReceber}
        onClose={onClose}
        onSaved={onSaved}
    />
);

export default Atualizar;
