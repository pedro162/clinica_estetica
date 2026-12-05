import React from 'react';
import { CrudDetailsModal } from '../../Crud/index.js';
import { CONTAS_RECEBER_ENDPOINTS } from '../Routes/index.js';
import Details from './details.js';

const Visualizar = ({ id, onClose }) => (
    <CrudDetailsModal
        title={`Conta a receber nº ${id}`}
        id={id}
        fetchOne={CONTAS_RECEBER_ENDPOINTS.one}
        details={Details}
        onClose={onClose}
    />
);

export default Visualizar;
