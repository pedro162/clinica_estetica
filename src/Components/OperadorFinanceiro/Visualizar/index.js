import React from 'react';
import { CrudDetailsModal } from '../../Crud/index.js';
import { OPERADOR_FINANCEIRO_ENDPOINTS } from '../Routes/index.js';
import Details from './details.js';

const Visualizar = ({ id, onClose }) => (
	<CrudDetailsModal
		title="Operador financeiro"
		id={id}
		fetchOne={OPERADOR_FINANCEIRO_ENDPOINTS.one}
		details={Details}
		onClose={onClose}
	/>
);

export default Visualizar;
