import React from 'react';
import { CrudDetailsModal } from '../../Crud/index.js';
import { CONSULTA_ENDPOINTS } from '../Routes/index.js';
import Details from './details.js';

const Visualizar = ({ id, onClose }) => (
    <CrudDetailsModal
        title="Atendimento"
        id={id}
        fetchOne={CONSULTA_ENDPOINTS.one}
        details={Details}
        onClose={onClose}
    />
);

export default Visualizar;
