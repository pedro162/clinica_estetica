import React from 'react';
import { CrudFormModal } from '../../Crud/index.js';
import { OPERADOR_FINANCEIRO_ENDPOINTS } from '../Routes/index.js';
import FormOperadorFinanceiro from '../FormOperadorFinanceiro/index.js';

const Atualizar = ({ id, onClose, onSaved }) => (
	<CrudFormModal
		title="Atualizar operador financeiro"
		id={id}
		fetchOne={OPERADOR_FINANCEIRO_ENDPOINTS.one}
		form={FormOperadorFinanceiro}
		onClose={onClose}
		onSaved={onSaved}
	/>
);

export default Atualizar;
