import React from 'react';
import { CrudDeleteModal } from '../../Crud/index.js';
import { FORMA_PAGAMENTO_ENDPOINTS } from '../Routes/index.js';
import Details from '../Visualizar/details.js';

const Excluir = ({ id, onClose, onDeleted }) => (
	<CrudDeleteModal
		title="Excluir forma de pagamento"
		id={id}
		fetchOne={FORMA_PAGAMENTO_ENDPOINTS.one}
		destroy={FORMA_PAGAMENTO_ENDPOINTS.destroy}
		details={Details}
		onClose={onClose}
		onDeleted={onDeleted}
	/>
);

export default Excluir;
