import React from 'react';
import { CrudDetailsModal } from '../../Crud/index.js';
import { ESTADO_ENDPOINTS } from '../Routes/index.js';
import Details from './details.js';

const Visualizar = ({ id, onClose }) => (
    <CrudDetailsModal
        title="Estado"
        id={id}
        fetchOne={ESTADO_ENDPOINTS.one}
        details={Details}
        onClose={onClose}
    />
);

export default Visualizar;
