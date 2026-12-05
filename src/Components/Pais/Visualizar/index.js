import React from 'react';
import { CrudDetailsModal } from '../../Crud/index.js';
import { PAIS_ENDPOINTS } from '../Routes/index.js';
import Details from './details.js';

const Visualizar = ({ id, onClose }) => (
    <CrudDetailsModal
        title="País"
        id={id}
        fetchOne={PAIS_ENDPOINTS.one}
        details={Details}
        onClose={onClose}
    />
);

export default Visualizar;
