import React from 'react';
import { CrudFormModal } from '../../Crud/index.js';
import { CIDADE_ENDPOINTS } from '../Routes/index.js';
import FormCidade from '../FormCidade/index.js';

const Atualizar = ({ id, onClose, onSaved }) => (
    <CrudFormModal
        title="Atualizar cidade"
        id={id}
        fetchOne={CIDADE_ENDPOINTS.one}
        form={FormCidade}
        onClose={onClose}
        onSaved={onSaved}
    />
);

export default Atualizar;
