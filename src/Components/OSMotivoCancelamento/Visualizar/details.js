import React from 'react';
import { DetailsList } from '../../Crud/index.js';
import { FORMAT_DATA_PT_BR } from '../../../functions/index.js';

const Details = ({ record }) => (
	<DetailsList
		items={[
			{ label: 'Código', value: record?.id },
			{ label: 'Criado em', value: FORMAT_DATA_PT_BR(record?.created_at) },
			{ label: 'Motivo', value: record?.motivo, full: true },
		]}
	/>
);

export default Details;
