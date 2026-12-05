import React from 'react';
import { CrudDetailsModal } from '../../Crud/index.js';
import { CAIXA_ENDPOINTS } from '../Routes/index.js';
import Details from './details.js';

const Visualizar = ({ id, onClose }) => (
    <CrudDetailsModal
        title="Caixa"
        id={id}
        fetchOne={CAIXA_ENDPOINTS.one}
        details={Details}
        onClose={onClose}
    />
);

export default Visualizar;
