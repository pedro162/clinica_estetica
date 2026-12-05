import React from 'react';
import { CrudDeleteModal } from '../../Crud/index.js';
import { DIAS_EXPEDIENTE_ENDPOINTS } from '../Routes/index.js';
import Details from '../Visualizar/details.js';

const Excluir = ({ id, onClose, onDeleted }) => (
    <CrudDeleteModal
        title="Excluir dia de expediente"
        id={id}
        fetchOne={DIAS_EXPEDIENTE_ENDPOINTS.one}
        destroy={DIAS_EXPEDIENTE_ENDPOINTS.destroy}
        details={Details}
        onClose={onClose}
        onDeleted={onDeleted}
    />
);

export default Excluir;
