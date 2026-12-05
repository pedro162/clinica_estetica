import React from 'react';
import { CrudDetailsModal } from '../../Crud/index.js';
import { CLIENTES_FICHAS_ENDPOINTS } from '../Routes/index.js';
import Details from './details.js';

const Visualizar = ({ id, onClose }) => (
    <CrudDetailsModal
        title="Ficha do cliente"
        id={id}
        fetchOne={CLIENTES_FICHAS_ENDPOINTS.one}
        details={Details}
        onClose={onClose}
    />
);

export default Visualizar;
