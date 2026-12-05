import React from 'react';
import { CrudFormModal } from '../../Crud/index.js';
import { PROFISSIONAIS_ENDPOINTS } from '../Routes/index.js';
import FormProfissionais from '../FormProfissionais/index.js';

const Atualizar = ({ id, onClose, onSaved }) => (
    <CrudFormModal
        title="Atualizar profissional"
        id={id}
        fetchOne={PROFISSIONAIS_ENDPOINTS.one}
        form={FormProfissionais}
        onClose={onClose}
        onSaved={onSaved}
    />
);

export default Atualizar;
