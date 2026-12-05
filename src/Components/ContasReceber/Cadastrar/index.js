import React from 'react';
import { CrudFormModal } from '../../Crud/index.js';
import FormContasReceber from '../FormContasReceber/index.js';

const Cadastrar = ({ onClose, onSaved }) => (
    <CrudFormModal
        title="Lançar conta a receber"
        form={FormContasReceber}
        onClose={onClose}
        onSaved={onSaved}
    />
);

export default Cadastrar;
