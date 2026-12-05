import React from 'react';
import { CrudFormModal } from '../../Crud/index.js';
import { CONSTRUTOR_FICHA_ENDPOINTS } from '../Routes/index.js';
import FormConstrutorFicha from '../FormConstrutorFicha/index.js';

const Atualizar = ({ id, onClose, onSaved }) => (
    <CrudFormModal
        title="Atualizar ficha"
        id={id}
        fetchOne={CONSTRUTOR_FICHA_ENDPOINTS.one}
        form={FormConstrutorFicha}
        onClose={onClose}
        onSaved={onSaved}
    />
);

export default Atualizar;
