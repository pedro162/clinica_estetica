import React from 'react';
import { CrudDetailsModal } from '../../Crud/index.js';
import { CONSTRUTOR_FICHA_ITEM_ENDPOINTS } from '../Routes/index.js';
import Details from './details.js';

const Visualizar = ({ id, onClose }) => (
    <CrudDetailsModal
        title="Item da ficha"
        id={id}
        fetchOne={CONSTRUTOR_FICHA_ITEM_ENDPOINTS.one}
        details={Details}
        onClose={onClose}
    />
);

export default Visualizar;
