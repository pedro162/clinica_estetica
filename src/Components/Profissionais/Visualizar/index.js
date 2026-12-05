import React from 'react';
import { CrudDetailsModal } from '../../Crud/index.js';
import { PROFISSIONAIS_ENDPOINTS } from '../Routes/index.js';
import Details from './details.js';

const Visualizar = ({ id, onClose }) => (
    <CrudDetailsModal
        title="Profissional"
        id={id}
        fetchOne={PROFISSIONAIS_ENDPOINTS.one}
        details={Details}
        onClose={onClose}
    />
);

export default Visualizar;
