import React from 'react';
import { CrudFormModal } from '../../Crud/index.js';
import { PAIS_ENDPOINTS } from '../Routes/index.js';
import FormPais from '../FormPais/index.js';

const Atualizar = ({ id, onClose, onSaved }) => (
    <CrudFormModal
        title="Atualizar país"
        id={id}
        fetchOne={PAIS_ENDPOINTS.one}
        form={FormPais}
        onClose={onClose}
        onSaved={onSaved}
    />
);

export default Atualizar;
