import React from 'react';
import { CrudFormModal } from '../../Crud/index.js';
import FormConstrutorFicha from '../FormConstrutorFicha/index.js';

const Cadastrar = ({ onClose, onSaved }) => (
    <CrudFormModal
        title="Cadastrar ficha"
        form={FormConstrutorFicha}
        onClose={onClose}
        onSaved={onSaved}
    />
);

export default Cadastrar;
