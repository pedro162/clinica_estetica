import React from 'react';
import { CrudFormModal } from '../../Crud/index.js';
import FormServico from '../FormServico/index.js';

const Cadastrar = ({ onClose, onSaved }) => (
    <CrudFormModal
        title="Cadastrar serviço"
        form={FormServico}
        onClose={onClose}
        onSaved={onSaved}
    />
);

export default Cadastrar;
