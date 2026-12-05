import React from 'react';
import { CrudFormModal } from '../../Crud/index.js';
import { CONTAS_RECEBER_ITEM_ENDPOINTS } from '../Routes/index.js';
import FormContasReceberItem from '../FormContasReceberItem/index.js';

const Atualizar = ({ id, onClose, onSaved }) => (
    <CrudFormModal
        title={`Atualizar parcela nº ${id}`}
        id={id}
        fetchOne={CONTAS_RECEBER_ITEM_ENDPOINTS.one}
        form={FormContasReceberItem}
        onClose={onClose}
        onSaved={onSaved}
    />
);

export default Atualizar;
