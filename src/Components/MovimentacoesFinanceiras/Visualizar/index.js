import React from 'react';
import { CrudDetailsModal } from '../../Crud/index.js';
import { MOVIMENTACOES_ENDPOINTS } from '../Routes/index.js';
import Details from './details.js';

const Visualizar = ({ id, onClose }) => (
    <CrudDetailsModal
        title={`Movimentação nº ${id}`}
        id={id}
        fetchOne={MOVIMENTACOES_ENDPOINTS.one}
        details={Details}
        onClose={onClose}
    />
);

export default Visualizar;
