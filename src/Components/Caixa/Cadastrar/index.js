import React from 'react';
import { CrudFormModal } from '../../Crud/index.js';
import FormCaixa from '../FormCaixa/index.js';

const Cadastrar = ({ onClose, onSaved }) => (
    <CrudFormModal
        title="Cadastrar caixa"
        form={FormCaixa}
        onClose={onClose}
        onSaved={onSaved}
    />
);

export default Cadastrar;
