import React from 'react';
import { CrudFormModal } from '../../Crud/index.js';
import { CLIENTES_ENDPOINTS } from '../Routes/index.js';
import FormCliente from '../FormCliente/index.js';

const Atualizar = ({ id, onClose, onSaved }) => (
    <CrudFormModal
        title="Atualizar cliente"
        id={id}
        fetchOne={CLIENTES_ENDPOINTS.one}
        form={FormCliente}
        onClose={onClose}
        onSaved={onSaved}
    />
);

export default Atualizar;
