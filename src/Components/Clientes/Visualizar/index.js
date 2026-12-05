import React from 'react';
import { CrudDetailsModal } from '../../Crud/index.js';
import { CLIENTES_ENDPOINTS } from '../Routes/index.js';
import Details from './details.js';

const Visualizar = ({ id, onClose }) => (
    <CrudDetailsModal
        title="Cliente"
        id={id}
        fetchOne={CLIENTES_ENDPOINTS.one}
        details={Details}
        onClose={onClose}
    />
);

export default Visualizar;
