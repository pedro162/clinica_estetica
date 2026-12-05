import React from 'react';
import { CrudFormModal } from '../../Crud/index.js';
import FormEspecialidade from '../FormEspecialidade/index.js';

const Cadastrar = ({ onClose, onSaved }) => (
    <CrudFormModal
        title="Cadastrar especialidade"
        form={FormEspecialidade}
        onClose={onClose}
        onSaved={onSaved}
    />
);

export default Cadastrar;
