import React from 'react';
import { DetailsList } from '../../Crud/index.js';
import { FORMAT_DATA_PT_BR } from '../../../functions/index.js';
import { yesNo } from '../../../functions/apiData.js';

const Details = ({ record }) => (
	<DetailsList
		title={record?.name}
		items={[
			{ label: 'Código', value: record?.id },
			{ label: 'Descrição', value: record?.descricao },
			{ label: 'Mínimo de parcelas', value: record?.qtdMinParcelas },
			{ label: 'Máximo de parcelas', value: record?.qtdParcelas },
			{ label: 'Dias médios', value: record?.diasmedios },
			{ label: 'Dias para a 1ª parcela', value: record?.qtd_dias_pri_parcela },
			{ label: 'Dias entre parcelas', value: record?.qtdDiasIntervaloParcelas },
			{ label: 'Gera duplicata manual', value: yesNo(record?.gerarDuplicataManual) },
			{ label: 'Plano aberto', value: yesNo(record?.isAberto) },
			{ label: 'Exibe no balcão', value: yesNo(record?.exibe_balcao) },
			{ label: 'Ativo', value: yesNo(record?.active) },
			{ label: 'Criado em', value: FORMAT_DATA_PT_BR(record?.created_at) },
		]}
	/>
);

export default Details;
