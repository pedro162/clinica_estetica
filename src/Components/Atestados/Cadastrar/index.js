import React from 'react';
import { CrudFormModal } from '../../Crud/index.js';
import FormAtestado from '../FormAtestado/index.js';

/**
 * Emissão de atestado. `initialValues`/`displayValues` abrem já preenchido
 * (ex.: a partir de um atendimento). onSaved(json) recebe o atestado emitido.
 */
const Cadastrar = ({ onClose, onSaved, initialValues, displayValues }) => (
    <CrudFormModal
        title="Emitir atestado"
        size="xl"
        form={FormAtestado}
        formProps={{ initialValues, displayValues }}
        submitLabel="Emitir atestado"
        onClose={onClose}
        onSaved={onSaved}
    />
);

export default Cadastrar;
