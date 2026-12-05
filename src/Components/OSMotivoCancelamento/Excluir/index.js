import React from 'react';
import { CrudDeleteModal } from '../../Crud/index.js';
import { OS_MOTIVO_CANCELAMENTO_ENDPOINTS } from '../Routes/index.js';
import Details from '../Visualizar/details.js';

const Excluir = ({ id, onClose, onDeleted }) => (
	<CrudDeleteModal
		title="Excluir motivo de cancelamento"
		id={id}
		fetchOne={OS_MOTIVO_CANCELAMENTO_ENDPOINTS.one}
		destroy={OS_MOTIVO_CANCELAMENTO_ENDPOINTS.destroy}
		details={Details}
		onClose={onClose}
		onDeleted={onDeleted}
	/>
);

export default Excluir;
