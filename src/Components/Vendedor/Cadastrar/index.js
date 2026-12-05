import React from 'react';
import { CrudFormModal } from '../../Crud/index.js';
import FormVendedor from '../FormVendedor/index.js';

const Cadastrar = ({ onClose, onSaved }) => (
	<CrudFormModal
		title="Cadastrar vendedor"
		form={FormVendedor}
		onClose={onClose}
		onSaved={onSaved}
	/>
);

export default Cadastrar;
