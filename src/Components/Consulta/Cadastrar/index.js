import React from 'react';
import { CrudFormModal } from '../../Crud/index.js';
import FormConsulta from '../FormConsulta/index.js';

/** `initialValues` permite abrir o cadastro já preenchido (ex.: cliente vindo da tela de clientes). */
const Cadastrar = ({ onClose, onSaved, initialValues }) => (
    <CrudFormModal
        title="Novo atendimento"
        form={FormConsulta}
        formProps={{ initialValues }}
        onClose={onClose}
        onSaved={onSaved}
    />
);

export default Cadastrar;
