import React from 'react';
import { CrudFormModal } from '../../Crud/index.js';
import { CONSTRUTOR_FICHA_ITEM_ENDPOINTS } from '../Routes/index.js';
import FormItem from '../FormItem/index.js';

const Atualizar = ({ id, onClose, onSaved }) => (
    <CrudFormModal
        title="Atualizar item da ficha"
        id={id}
        fetchOne={CONSTRUTOR_FICHA_ITEM_ENDPOINTS.one}
        form={FormItem}
        onClose={onClose}
        onSaved={onSaved}
    />
);

export default Atualizar;
