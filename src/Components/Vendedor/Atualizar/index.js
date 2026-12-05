import React from 'react';
import { CrudFormModal } from '../../Crud/index.js';
import { VENDEDOR_ENDPOINTS } from '../Routes/index.js';
import FormVendedor from '../FormVendedor/index.js';

const Atualizar = ({ id, onClose, onSaved }) => (
	<CrudFormModal
		title="Atualizar vendedor"
		id={id}
		fetchOne={VENDEDOR_ENDPOINTS.one}
		form={FormVendedor}
		onClose={onClose}
		onSaved={onSaved}
	/>
);

export default Atualizar;
