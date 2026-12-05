import React from 'react';
import { CrudDetailsModal } from '../../Crud/index.js';
import { VENDEDOR_ENDPOINTS } from '../Routes/index.js';
import Details from './details.js';

const Visualizar = ({ id, onClose }) => (
	<CrudDetailsModal
		title="Vendedor"
		id={id}
		fetchOne={VENDEDOR_ENDPOINTS.one}
		details={Details}
		onClose={onClose}
	/>
);

export default Visualizar;
