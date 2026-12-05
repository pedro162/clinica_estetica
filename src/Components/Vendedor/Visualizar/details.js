import React from 'react';
import { DetailsList } from '../../Crud/index.js';
import { FORMAT_DATA_PT_BR, FORMAT_MONEY } from '../../../functions/index.js';
import { yesNo } from '../../../functions/apiData.js';
import { situacaoLabel, filialName } from '../constants.js';

const Details = ({ record }) => (
	<DetailsList
		title={record?.pessoa?.name}
		items={[
			{ label: 'Código', value: record?.id },
			{ label: 'Filial', value: filialName(record) || record?.filial_id },
			{ label: 'Meta de positivação', value: record?.metaPositivacao },
			{ label: 'Meta de faturamento', value: FORMAT_MONEY(record?.metaFaturamento) },
			{ label: 'Meta de margem (%)', value: record?.metaMargem },
			{ label: 'Situação', value: situacaoLabel(record?.situacao) },
			{ label: 'Visualiza outros vendedores', value: yesNo(record?.acessaTodosRcas) },
			{ label: 'Criado em', value: FORMAT_DATA_PT_BR(record?.created_at) },
		]}
	/>
);

export default Details;
