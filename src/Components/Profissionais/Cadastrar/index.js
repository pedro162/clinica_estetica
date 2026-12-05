import React from 'react';
import { CrudFormModal } from '../../Crud/index.js';
import FormProfissionais from '../FormProfissionais/index.js';

const Cadastrar = ({ onClose, onSaved }) => (
    <CrudFormModal
        title="Cadastrar profissional"
        form={FormProfissionais}
        onClose={onClose}
        onSaved={onSaved}
    />
);

export default Cadastrar;
