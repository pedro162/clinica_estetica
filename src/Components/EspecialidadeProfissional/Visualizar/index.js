import React from 'react';
import { CrudDetailsModal } from '../../Crud/index.js';
import { ESPECIALIDADE_ENDPOINTS } from '../Routes/index.js';
import Details from './details.js';

const Visualizar = ({ id, onClose }) => (
    <CrudDetailsModal
        title="Especialidade"
        id={id}
        fetchOne={ESPECIALIDADE_ENDPOINTS.one}
        details={Details}
        onClose={onClose}
    />
);

export default Visualizar;
