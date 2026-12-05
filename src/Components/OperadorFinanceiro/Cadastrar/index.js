import React from 'react';
import { CrudFormModal } from '../../Crud/index.js';
import FormOperadorFinanceiro from '../FormOperadorFinanceiro/index.js';

const Cadastrar = ({ onClose, onSaved }) => (
	<CrudFormModal
		title="Cadastrar operador financeiro"
		form={FormOperadorFinanceiro}
		onClose={onClose}
		onSaved={onSaved}
	/>
);

export default Cadastrar;
