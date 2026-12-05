import React from 'react';
import { CrudFormModal } from '../../Crud/index.js';
import FormEstado from '../FormEstado/index.js';

const Cadastrar = ({ onClose, onSaved }) => (
    <CrudFormModal
        title="Cadastrar estado"
        form={FormEstado}
        onClose={onClose}
        onSaved={onSaved}
    />
);

export default Cadastrar;
