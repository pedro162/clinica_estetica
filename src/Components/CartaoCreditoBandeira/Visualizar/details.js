import React from 'react';
import { DetailsList } from '../../Crud/index.js';
import { FORMAT_DATA_PT_BR } from '../../../functions/index.js';
import { yesNo } from '../../../functions/apiData.js';

const Details = ({ record }) => (
	<DetailsList
		title={record?.name}
		items={[
			{ label: 'Código', value: record?.id },
			{ label: 'Bandeira padrão', value: yesNo(record?.standard) },
			{ label: 'Ativo', value: yesNo(record?.active) },
			{ label: 'Criado em', value: FORMAT_DATA_PT_BR(record?.created_at) },
		]}
	/>
);

export default Details;
