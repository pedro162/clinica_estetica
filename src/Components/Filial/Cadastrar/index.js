import React from 'react';
import { CrudFormModal } from '../../Crud/index.js';
import FormFilial from '../FormFilial/index.js';

const Cadastrar = ({ onClose, onSaved }) => (
    <CrudFormModal
        title="Cadastrar filial"
        form={FormFilial}
        onClose={onClose}
        onSaved={onSaved}
    />
);

export default Cadastrar;
