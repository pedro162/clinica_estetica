import React from 'react';
import { CrudFormModal } from '../../Crud/index.js';
import { FORMA_PAGAMENTO_ENDPOINTS } from '../Routes/index.js';
import FormFormaPagamento from '../FormFormaPagamento/index.js';

const Atualizar = ({ id, onClose, onSaved }) => (
	<CrudFormModal
		title="Atualizar forma de pagamento"
		id={id}
		fetchOne={FORMA_PAGAMENTO_ENDPOINTS.one}
		form={FormFormaPagamento}
		onClose={onClose}
		onSaved={onSaved}
	/>
);

export default Atualizar;
