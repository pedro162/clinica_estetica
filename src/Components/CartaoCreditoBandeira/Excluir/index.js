import React from 'react';
import { CrudDeleteModal } from '../../Crud/index.js';
import { BANDEIRA_CARTAO_ENDPOINTS } from '../Routes/index.js';
import Details from '../Visualizar/details.js';

const Excluir = ({ id, onClose, onDeleted }) => (
	<CrudDeleteModal
		title="Excluir bandeira de cartão"
		id={id}
		fetchOne={BANDEIRA_CARTAO_ENDPOINTS.one}
		destroy={BANDEIRA_CARTAO_ENDPOINTS.destroy}
		details={Details}
		onClose={onClose}
		onDeleted={onDeleted}
	/>
);

export default Excluir;
