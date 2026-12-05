import React from 'react';
import { CrudFormModal } from '../../Crud/index.js';
import FormPais from '../FormPais/index.js';

const Cadastrar = ({ onClose, onSaved }) => (
    <CrudFormModal
        title="Cadastrar país"
        form={FormPais}
        onClose={onClose}
        onSaved={onSaved}
    />
);

export default Cadastrar;
