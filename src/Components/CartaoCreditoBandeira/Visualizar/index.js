import React from 'react';
import { CrudDetailsModal } from '../../Crud/index.js';
import { BANDEIRA_CARTAO_ENDPOINTS } from '../Routes/index.js';
import Details from './details.js';

const Visualizar = ({ id, onClose }) => (
	<CrudDetailsModal
		title="Bandeira de cartão"
		id={id}
		fetchOne={BANDEIRA_CARTAO_ENDPOINTS.one}
		details={Details}
		onClose={onClose}
	/>
);

export default Visualizar;
