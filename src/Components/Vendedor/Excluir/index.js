import React from 'react';
import { CrudDeleteModal } from '../../Crud/index.js';
import { VENDEDOR_ENDPOINTS } from '../Routes/index.js';
import Details from '../Visualizar/details.js';

const Excluir = ({ id, onClose, onDeleted }) => (
	<CrudDeleteModal
		title="Excluir vendedor"
		id={id}
		fetchOne={VENDEDOR_ENDPOINTS.one}
		destroy={VENDEDOR_ENDPOINTS.destroy}
		details={Details}
		onClose={onClose}
		onDeleted={onDeleted}
	/>
);

export default Excluir;
