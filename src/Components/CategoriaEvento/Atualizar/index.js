import React from 'react';
import { CrudFormModal } from '../../Crud/index.js';
import { CATEGORIA_EVENTO_ENDPOINTS } from '../Routes/index.js';
import FormCategoriaEvento from '../FormCategoriaEvento/index.js';

const Atualizar = ({ id, onClose, onSaved }) => (
    <CrudFormModal
        title="Atualizar categoria de evento"
        id={id}
        fetchOne={CATEGORIA_EVENTO_ENDPOINTS.one}
        form={FormCategoriaEvento}
        onClose={onClose}
        onSaved={onSaved}
    />
);

export default Atualizar;
