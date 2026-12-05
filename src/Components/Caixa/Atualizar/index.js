import React from 'react';
import { CrudFormModal } from '../../Crud/index.js';
import { CAIXA_ENDPOINTS } from '../Routes/index.js';
import FormCaixa from '../FormCaixa/index.js';

const Atualizar = ({ id, onClose, onSaved }) => (
    <CrudFormModal
        title="Atualizar caixa"
        id={id}
        fetchOne={CAIXA_ENDPOINTS.one}
        form={FormCaixa}
        onClose={onClose}
        onSaved={onSaved}
    />
);

export default Atualizar;
