import React from 'react';
import { CrudDetailsModal } from '../../Crud/index.js';
import { GRUPOS_ENDPOINTS } from '../Routes/index.js';
import Details from './details.js';

const Visualizar = ({ id, onClose }) => (
    <CrudDetailsModal
        title="Grupo"
        id={id}
        fetchOne={GRUPOS_ENDPOINTS.one}
        details={Details}
        onClose={onClose}
    />
);

export default Visualizar;
