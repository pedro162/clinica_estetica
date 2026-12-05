import React from 'react';
import { CrudFormModal } from '../../Crud/index.js';
import { ATESTADOS_ENDPOINTS } from '../Routes/index.js';
import FormAtestado from '../FormAtestado/index.js';

const Atualizar = ({ id, onClose, onSaved }) => (
    <CrudFormModal
        title={`Atualizar atestado nº A${id}`}
        size="xl"
        id={id}
        fetchOne={ATESTADOS_ENDPOINTS.one}
        form={FormAtestado}
        onClose={onClose}
        onSaved={onSaved}
    />
);

export default Atualizar;
