import React from 'react';
import { CrudFormModal } from '../../Crud/index.js';
import FormParametro from '../FormParametro/index.js';

const Cadastrar = ({ onClose, onSaved }) => (
    <CrudFormModal
        title="Cadastrar parâmetro"
        form={FormParametro}
        onClose={onClose}
        onSaved={onSaved}
    />
);

export default Cadastrar;
