import React from 'react';
import { CrudDetailsModal } from '../../Crud/index.js';
import { OS_MOTIVO_CANCELAMENTO_ENDPOINTS } from '../Routes/index.js';
import Details from './details.js';

const Visualizar = ({ id, onClose }) => (
	<CrudDetailsModal
		title="Motivo de cancelamento"
		id={id}
		fetchOne={OS_MOTIVO_CANCELAMENTO_ENDPOINTS.one}
		details={Details}
		onClose={onClose}
	/>
);

export default Visualizar;
