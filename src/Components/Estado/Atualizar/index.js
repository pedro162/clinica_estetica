import React from 'react';
import { CrudFormModal } from '../../Crud/index.js';
import { ESTADO_ENDPOINTS } from '../Routes/index.js';
import FormEstado from '../FormEstado/index.js';

const Atualizar = ({ id, onClose, onSaved }) => (
    <CrudFormModal
        title="Atualizar estado"
        id={id}
        fetchOne={ESTADO_ENDPOINTS.one}
        form={FormEstado}
        onClose={onClose}
        onSaved={onSaved}
    />
);

export default Atualizar;
