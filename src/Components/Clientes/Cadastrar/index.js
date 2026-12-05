import React from 'react';
import { CrudFormModal } from '../../Crud/index.js';
import FormCliente from '../FormCliente/index.js';

const Cadastrar = ({ onClose, onSaved }) => (
    <CrudFormModal
        title="Cadastrar cliente"
        form={FormCliente}
        onClose={onClose}
        onSaved={onSaved}
    />
);

export default Cadastrar;
