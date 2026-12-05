import React from 'react';
import { CrudDetailsModal } from '../../Crud/index.js';
import { CATEGORIA_EVENTO_ENDPOINTS } from '../Routes/index.js';
import Details from './details.js';

const Visualizar = ({ id, onClose }) => (
    <CrudDetailsModal
        title="Categoria de evento"
        id={id}
        fetchOne={CATEGORIA_EVENTO_ENDPOINTS.one}
        details={Details}
        onClose={onClose}
    />
);

export default Visualizar;
