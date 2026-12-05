import React from 'react';
import { CrudDeleteModal } from '../../Crud/index.js';
import { PLANO_PAGAMENTO_ENDPOINTS } from '../Routes/index.js';
import Details from '../Visualizar/details.js';

const Excluir = ({ id, onClose, onDeleted }) => (
	<CrudDeleteModal
		title="Excluir plano de pagamento"
		id={id}
		fetchOne={PLANO_PAGAMENTO_ENDPOINTS.one}
		destroy={PLANO_PAGAMENTO_ENDPOINTS.destroy}
		details={Details}
		onClose={onClose}
		onDeleted={onDeleted}
	/>
);

export default Excluir;
