import React from 'react';
import { CrudFormModal } from '../../Crud/index.js';
import FormDiaExpediente from '../FormDiaExpediente/index.js';

const Cadastrar = ({ onClose, onSaved }) => (
    <CrudFormModal
        title="Cadastrar dia de expediente"
        form={FormDiaExpediente}
        onClose={onClose}
        onSaved={onSaved}
    />
);

export default Cadastrar;
