import React from 'react';
import { CrudFormModal } from '../../Crud/index.js';
import { PLANO_PAGAMENTO_ENDPOINTS } from '../Routes/index.js';
import FormPlanoPagamento from '../FormPlanoPagamento/index.js';

const Atualizar = ({ id, onClose, onSaved }) => (
	<CrudFormModal
		title="Atualizar plano de pagamento"
		id={id}
		fetchOne={PLANO_PAGAMENTO_ENDPOINTS.one}
		form={FormPlanoPagamento}
		onClose={onClose}
		onSaved={onSaved}
	/>
);

export default Atualizar;
