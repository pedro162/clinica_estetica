import React from 'react';
import { CrudFormModal } from '../../Crud/index.js';
import FormGrupo from '../FormGrupo/index.js';

const Cadastrar = ({ onClose, onSaved }) => (
    <CrudFormModal
        title="Cadastrar grupo"
        form={FormGrupo}
        onClose={onClose}
        onSaved={onSaved}
    />
);

export default Cadastrar;
