import React from 'react';
import { CrudFormModal } from '../../Crud/index.js';
import { PARAMETRO_ENDPOINTS } from '../Routes/index.js';
import FormParametro from '../FormParametro/index.js';

const Atualizar = ({ id, onClose, onSaved }) => (
    <CrudFormModal
        title="Atualizar parâmetro"
        id={id}
        fetchOne={PARAMETRO_ENDPOINTS.one}
        form={FormParametro}
        onClose={onClose}
        onSaved={onSaved}
    />
);

export default Atualizar;
