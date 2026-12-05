import React from 'react';
import { CrudFormModal } from '../../Crud/index.js';
import { CONSULTA_ENDPOINTS } from '../Routes/index.js';
import FormConsulta from '../FormConsulta/index.js';

const Atualizar = ({ id, onClose, onSaved }) => (
    <CrudFormModal
        title="Atualizar atendimento"
        id={id}
        fetchOne={CONSULTA_ENDPOINTS.one}
        form={FormConsulta}
        onClose={onClose}
        onSaved={onSaved}
    />
);

export default Atualizar;
