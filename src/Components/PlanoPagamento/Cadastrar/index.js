import React from 'react';
import { CrudFormModal } from '../../Crud/index.js';
import FormPlanoPagamento from '../FormPlanoPagamento/index.js';

const Cadastrar = ({ onClose, onSaved }) => (
	<CrudFormModal
		title="Cadastrar plano de pagamento"
		form={FormPlanoPagamento}
		onClose={onClose}
		onSaved={onSaved}
	/>
);

export default Cadastrar;
