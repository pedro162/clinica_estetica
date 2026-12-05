import React from 'react';
import { CrudDeleteModal } from '../../Crud/index.js';
import { CONSTRUTOR_FICHA_GRUPO_ENDPOINTS } from '../Routes/index.js';
import Details from '../Visualizar/details.js';

const Excluir = ({ id, onClose, onDeleted }) => (
    <CrudDeleteModal
        title="Excluir grupo da ficha"
        id={id}
        fetchOne={CONSTRUTOR_FICHA_GRUPO_ENDPOINTS.one}
        destroy={CONSTRUTOR_FICHA_GRUPO_ENDPOINTS.destroy}
        details={Details}
        onClose={onClose}
        onDeleted={onDeleted}
    />
);

export default Excluir;
