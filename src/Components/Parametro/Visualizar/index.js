import React from 'react';
import { CrudDetailsModal } from '../../Crud/index.js';
import { PARAMETRO_ENDPOINTS } from '../Routes/index.js';
import Details from './details.js';

const Visualizar = ({ id, onClose }) => (
    <CrudDetailsModal
        title="Parâmetro"
        id={id}
        fetchOne={PARAMETRO_ENDPOINTS.one}
        details={Details}
        onClose={onClose}
    />
);

export default Visualizar;
