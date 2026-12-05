import React from 'react';
import { CrudFormModal } from '../../Crud/index.js';
import { DIAS_EXPEDIENTE_ENDPOINTS } from '../Routes/index.js';
import FormDiaExpediente from '../FormDiaExpediente/index.js';

const Atualizar = ({ id, onClose, onSaved }) => (
    <CrudFormModal
        title="Atualizar dia de expediente"
        id={id}
        fetchOne={DIAS_EXPEDIENTE_ENDPOINTS.one}
        form={FormDiaExpediente}
        onClose={onClose}
        onSaved={onSaved}
    />
);

export default Atualizar;
