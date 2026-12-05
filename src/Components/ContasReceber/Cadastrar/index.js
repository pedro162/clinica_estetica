import React from 'react';
import { CrudFormModal } from '../../Crud/index.js';
import FormContasReceber from '../FormContasReceber/index.js';

/**
 * `initialValues` / `displayValues` permitem abrir o lançamento já preenchido,
 * ex.: cobrança de um atendimento concluído (veja Consulta/GerarCobranca).
 */
const Cadastrar = ({ onClose, onSaved, initialValues, displayValues, title = 'Lançar conta a receber' }) => (
    <CrudFormModal
        title={title}
        form={FormContasReceber}
        formProps={{ initialValues, displayValues }}
        onClose={onClose}
        onSaved={onSaved}
    />
);

export default Cadastrar;
