import React from 'react';
import { CrudDetailsModal } from '../../Crud/index.js';
import { CIDADE_ENDPOINTS } from '../Routes/index.js';
import Details from './details.js';

const Visualizar = ({ id, onClose }) => (
    <CrudDetailsModal
        title="Cidade"
        id={id}
        fetchOne={CIDADE_ENDPOINTS.one}
        details={Details}
        onClose={onClose}
    />
);

export default Visualizar;
