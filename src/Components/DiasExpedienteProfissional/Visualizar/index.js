import React from 'react';
import { CrudDetailsModal } from '../../Crud/index.js';
import { DIAS_EXPEDIENTE_ENDPOINTS } from '../Routes/index.js';
import Details from './details.js';

const Visualizar = ({ id, onClose }) => (
    <CrudDetailsModal
        title="Dia de expediente"
        id={id}
        fetchOne={DIAS_EXPEDIENTE_ENDPOINTS.one}
        details={Details}
        onClose={onClose}
    />
);

export default Visualizar;
