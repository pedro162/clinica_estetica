import React from 'react';
import { DetailsList } from '../../Crud/index.js';
import { FORMAT_DATA_PT_BR } from '../../../functions/index.js';
import { yesNo } from '../../../functions/apiData.js';
import { tipoLabel, tipoPagamentoLabel } from '../constants.js';

const names = (list, getName = (item) => item?.name) =>
	Array.isArray(list) && list.length > 0 ? list.map(getName).filter(Boolean).join(', ') : null;

const Details = ({ record }) => (
	<DetailsList
		title={record?.name}
		items={[
			{ label: 'Código', value: record?.id },
			{ label: 'Código de cobrança', value: record?.cdCobrancaTipo },
			{ label: 'Tipo', value: tipoLabel(record?.tipo) },
			{ label: 'Condição de pagamento', value: tipoPagamentoLabel(record?.tpPagamento) },
			{ label: 'Tem entrada', value: yesNo(record?.hasEntrada) },
			{ label: 'Gera comissão', value: yesNo(record?.hasComissao) },
			{ label: 'Controla limite de crédito', value: yesNo(record?.hasLimiteDeCredito) },
			{ label: 'Tem acerto de caixa', value: yesNo(record?.hasAcertoCaixa) },
			{ label: 'Usa operador financeiro', value: yesNo(record?.hasOperadorFinanceiro) },
			{ label: 'Ativo', value: yesNo(record?.active) },
			{ label: 'Planos de pagamento', value: names(record?.plano_pagamento), full: true },
			{ label: 'Operadores financeiros', value: names(record?.operador_financeiro, (item) => item?.pessoa?.name), full: true },
			{ label: 'Criado em', value: FORMAT_DATA_PT_BR(record?.created_at) },
		]}
	/>
);

export default Details;
