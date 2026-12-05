import React from 'react';
import { CrudFormModal } from '../../Crud/index.js';
import FormOSMotivoCancelamento from '../FormOSMotivoCancelamento/index.js';

const Cadastrar = ({ onClose, onSaved }) => (
	<CrudFormModal
		title="Cadastrar motivo de cancelamento"
		form={FormOSMotivoCancelamento}
		onClose={onClose}
		onSaved={onSaved}
	/>
);

export default Cadastrar;
