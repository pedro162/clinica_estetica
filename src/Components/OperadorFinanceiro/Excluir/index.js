import React from 'react';
import { CrudDeleteModal } from '../../Crud/index.js';
import { OPERADOR_FINANCEIRO_ENDPOINTS } from '../Routes/index.js';
import Details from '../Visualizar/details.js';

const Excluir = ({ id, onClose, onDeleted }) => (
	<CrudDeleteModal
		title="Excluir operador financeiro"
		id={id}
		fetchOne={OPERADOR_FINANCEIRO_ENDPOINTS.one}
		destroy={OPERADOR_FINANCEIRO_ENDPOINTS.destroy}
		details={Details}
		onClose={onClose}
		onDeleted={onDeleted}
	/>
);

export default Excluir;
