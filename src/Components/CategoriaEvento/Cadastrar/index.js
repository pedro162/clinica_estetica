import React from 'react';
import { CrudFormModal } from '../../Crud/index.js';
import FormCategoriaEvento from '../FormCategoriaEvento/index.js';

const Cadastrar = ({ onClose, onSaved }) => (
    <CrudFormModal
        title="Cadastrar categoria de evento"
        form={FormCategoriaEvento}
        onClose={onClose}
        onSaved={onSaved}
    />
);

export default Cadastrar;
