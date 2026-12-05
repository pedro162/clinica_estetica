import React from 'react';
import { CrudFormModal } from '../../Crud/index.js';
import { OS_MOTIVO_CANCELAMENTO_ENDPOINTS } from '../Routes/index.js';
import FormOSMotivoCancelamento from '../FormOSMotivoCancelamento/index.js';

const Atualizar = ({ id, onClose, onSaved }) => (
	<CrudFormModal
		title="Atualizar motivo de cancelamento"
		id={id}
		fetchOne={OS_MOTIVO_CANCELAMENTO_ENDPOINTS.one}
		form={FormOSMotivoCancelamento}
		onClose={onClose}
		onSaved={onSaved}
	/>
);

export default Atualizar;
