import React from 'react';
import { CrudDeleteModal } from '../../Crud/index.js';
import { CATEGORIA_EVENTO_ENDPOINTS } from '../Routes/index.js';
import Details from '../Visualizar/details.js';

const Excluir = ({ id, onClose, onDeleted }) => (
    <CrudDeleteModal
        title="Excluir categoria de evento"
        id={id}
        fetchOne={CATEGORIA_EVENTO_ENDPOINTS.one}
        destroy={CATEGORIA_EVENTO_ENDPOINTS.destroy}
        details={Details}
        onClose={onClose}
        onDeleted={onDeleted}
    />
);

export default Excluir;
