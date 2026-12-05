import React from 'react';
import { CrudDetailsModal } from '../../Crud/index.js';
import { SERVICO_ENDPOINTS } from '../Routes/index.js';
import Details from './details.js';

const Visualizar = ({ id, onClose }) => (
    <CrudDetailsModal
        title="Serviço"
        id={id}
        fetchOne={SERVICO_ENDPOINTS.one}
        details={Details}
        onClose={onClose}
    />
);

export default Visualizar;
