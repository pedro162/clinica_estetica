import React from 'react';
import { CrudFormModal } from '../../Crud/index.js';
import { CLIENTES_FICHAS_ENDPOINTS } from '../Routes/index.js';
import FormClientesFichas from '../FormClientesFichas/index.js';

const Atualizar = ({ id, onClose, onSaved }) => (
    <CrudFormModal
        title="Atualizar ficha"
        size="xl"
        id={id}
        fetchOne={CLIENTES_FICHAS_ENDPOINTS.one}
        form={FormClientesFichas}
        onClose={onClose}
        onSaved={onSaved}
    />
);

export default Atualizar;
