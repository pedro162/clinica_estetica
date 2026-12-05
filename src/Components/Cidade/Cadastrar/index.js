import React from 'react';
import { CrudFormModal } from '../../Crud/index.js';
import FormCidade from '../FormCidade/index.js';

const Cadastrar = ({ onClose, onSaved }) => (
    <CrudFormModal
        title="Cadastrar cidade"
        form={FormCidade}
        onClose={onClose}
        onSaved={onSaved}
    />
);

export default Cadastrar;
