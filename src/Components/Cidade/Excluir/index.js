import React from 'react';
import { CrudDeleteModal } from '../../Crud/index.js';
import { CIDADE_ENDPOINTS } from '../Routes/index.js';
import Details from '../Visualizar/details.js';

const Excluir = ({ id, onClose, onDeleted }) => (
    <CrudDeleteModal
        title="Excluir cidade"
        id={id}
        fetchOne={CIDADE_ENDPOINTS.one}
        destroy={CIDADE_ENDPOINTS.destroy}
        details={Details}
        onClose={onClose}
        onDeleted={onDeleted}
    />
);

export default Excluir;
