import React from 'react';
import { CrudFormModal } from '../../Crud/index.js';
import { SERVICO_ENDPOINTS } from '../Routes/index.js';
import FormServico from '../FormServico/index.js';

const Atualizar = ({ id, onClose, onSaved }) => (
    <CrudFormModal
        title="Atualizar serviço"
        id={id}
        fetchOne={SERVICO_ENDPOINTS.one}
        form={FormServico}
        onClose={onClose}
        onSaved={onSaved}
    />
);

export default Atualizar;
