import React from 'react';
import { CrudFormModal } from '../../Crud/index.js';
import FormClientesFichas from '../FormClientesFichas/index.js';

/** `initialValues` permite abrir já com o cliente preenchido (ex.: a partir da tela de clientes). */
const Cadastrar = ({ onClose, onSaved, initialValues }) => (
    <CrudFormModal
        title="Nova ficha"
        size="xl"
        form={FormClientesFichas}
        formProps={{ initialValues }}
        onClose={onClose}
        onSaved={onSaved}
    />
);

export default Cadastrar;
