import React from 'react';
import { CrudFormModal } from '../../Crud/index.js';
import { BANDEIRA_CARTAO_ENDPOINTS } from '../Routes/index.js';
import FormCartaoCreditoBandeira from '../FormCartaoCreditoBandeira/index.js';

const Atualizar = ({ id, onClose, onSaved }) => (
	<CrudFormModal
		title="Atualizar bandeira de cartão"
		id={id}
		fetchOne={BANDEIRA_CARTAO_ENDPOINTS.one}
		form={FormCartaoCreditoBandeira}
		onClose={onClose}
		onSaved={onSaved}
	/>
);

export default Atualizar;
