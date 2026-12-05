import React from 'react';
import { CrudFormModal } from '../../Crud/index.js';
import FormContasPagar from '../FormContasPagar/index.js';

const Cadastrar = ({ onClose, onSaved }) => (
    <CrudFormModal
        title="Lançar conta a pagar"
        form={FormContasPagar}
        onClose={onClose}
        onSaved={onSaved}
    />
);

export default Cadastrar;
