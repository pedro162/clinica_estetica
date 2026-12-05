import React from 'react';
import { CrudFormModal } from '../../Crud/index.js';
import FormFormaPagamento from '../FormFormaPagamento/index.js';

const Cadastrar = ({ onClose, onSaved }) => (
	<CrudFormModal
		title="Cadastrar forma de pagamento"
		form={FormFormaPagamento}
		onClose={onClose}
		onSaved={onSaved}
	/>
);

export default Cadastrar;
