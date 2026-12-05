import React from 'react';
import { CrudFormModal } from '../../Crud/index.js';
import { FILIAL_ENDPOINTS } from '../Routes/index.js';
import FormFilial from '../FormFilial/index.js';

const Atualizar = ({ id, onClose, onSaved }) => (
    <CrudFormModal
        title="Atualizar filial"
        id={id}
        fetchOne={FILIAL_ENDPOINTS.one}
        form={FormFilial}
        onClose={onClose}
        onSaved={onSaved}
    />
);

export default Atualizar;
