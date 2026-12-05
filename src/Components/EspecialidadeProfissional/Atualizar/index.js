import React from 'react';
import { CrudFormModal } from '../../Crud/index.js';
import { ESPECIALIDADE_ENDPOINTS } from '../Routes/index.js';
import FormEspecialidade from '../FormEspecialidade/index.js';

const Atualizar = ({ id, onClose, onSaved }) => (
    <CrudFormModal
        title="Atualizar especialidade"
        id={id}
        fetchOne={ESPECIALIDADE_ENDPOINTS.one}
        form={FormEspecialidade}
        onClose={onClose}
        onSaved={onSaved}
    />
);

export default Atualizar;
