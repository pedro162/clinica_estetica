import React from 'react';
import { CrudFormModal } from '../../Crud/index.js';
import { GRUPOS_ENDPOINTS } from '../Routes/index.js';
import FormGrupo from '../FormGrupo/index.js';

const Atualizar = ({ id, onClose, onSaved }) => (
    <CrudFormModal
        title="Atualizar grupo"
        id={id}
        fetchOne={GRUPOS_ENDPOINTS.one}
        form={FormGrupo}
        onClose={onClose}
        onSaved={onSaved}
    />
);

export default Atualizar;
