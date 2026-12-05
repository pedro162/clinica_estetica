import React from 'react';
import { CrudDetailsModal } from '../../Crud/index.js';
import { PLANO_PAGAMENTO_ENDPOINTS } from '../Routes/index.js';
import Details from './details.js';

const Visualizar = ({ id, onClose }) => (
	<CrudDetailsModal
		title="Plano de pagamento"
		id={id}
		fetchOne={PLANO_PAGAMENTO_ENDPOINTS.one}
		details={Details}
		onClose={onClose}
	/>
);

export default Visualizar;
