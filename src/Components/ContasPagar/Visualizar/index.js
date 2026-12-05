import React from 'react';
import { CrudDetailsModal } from '../../Crud/index.js';
import { CONTAS_PAGAR_ENDPOINTS } from '../Routes/index.js';
import Details from './details.js';

const Visualizar = ({ id, onClose }) => (
    <CrudDetailsModal
        title={`Conta a pagar nº ${id}`}
        id={id}
        fetchOne={CONTAS_PAGAR_ENDPOINTS.one}
        details={Details}
        onClose={onClose}
    />
);

export default Visualizar;
