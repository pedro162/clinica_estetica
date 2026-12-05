import React from 'react';
import { CrudDetailsModal } from '../../Crud/index.js';
import { FORMA_PAGAMENTO_ENDPOINTS } from '../Routes/index.js';
import Details from './details.js';

const Visualizar = ({ id, onClose }) => (
	<CrudDetailsModal
		title="Forma de pagamento"
		id={id}
		fetchOne={FORMA_PAGAMENTO_ENDPOINTS.one}
		details={Details}
		onClose={onClose}
	/>
);

export default Visualizar;
