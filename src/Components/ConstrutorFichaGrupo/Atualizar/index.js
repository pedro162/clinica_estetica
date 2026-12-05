import React from 'react';
import { CrudFormModal } from '../../Crud/index.js';
import { CONSTRUTOR_FICHA_GRUPO_ENDPOINTS } from '../Routes/index.js';
import FormGrupo from '../FormGrupo/index.js';

const Atualizar = ({ id, onClose, onSaved }) => (
    <CrudFormModal
        title="Atualizar grupo da ficha"
        id={id}
        fetchOne={CONSTRUTOR_FICHA_GRUPO_ENDPOINTS.one}
        form={FormGrupo}
        onClose={onClose}
        onSaved={onSaved}
    />
);

export default Atualizar;
