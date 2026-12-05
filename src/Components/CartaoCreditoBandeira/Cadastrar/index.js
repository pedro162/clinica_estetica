import React from 'react';
import { CrudFormModal } from '../../Crud/index.js';
import FormCartaoCreditoBandeira from '../FormCartaoCreditoBandeira/index.js';

const Cadastrar = ({ onClose, onSaved }) => (
	<CrudFormModal
		title="Cadastrar bandeira de cartão"
		form={FormCartaoCreditoBandeira}
		onClose={onClose}
		onSaved={onSaved}
	/>
);

export default Cadastrar;
