import React from 'react';
import { DetailsList } from '../../Crud/index.js';
import { FORMAT_DATA_PT_BR, FORMAT_MONEY } from '../../../functions/index.js';
import { yesNo } from '../../../functions/apiData.js';

const LOCAL_ATUALIZACAO = { banco: 'Banco', empresa: 'Empresa' };

const Details = ({ record }) => (
	<DetailsList
		title={record?.pessoa?.name}
		items={[
			{ label: 'Código', value: record?.id },
			{ label: 'Filial', value: record?.filial?.name_filial ?? record?.filial_id },
			{ label: 'Valor da tarifa', value: FORMAT_MONEY(record?.vrTarifa) },
			{ label: 'Valor de desconto', value: FORMAT_MONEY(record?.vrDesconto) },
			{ label: 'Desconto (%)', value: record?.vrPorcentagemDesconto },
			{ label: 'Remessa atual', value: record?.nrRemessaAtual },
			{ label: 'Nosso número atual', value: record?.nrNossoNumero },
			{ label: 'Dias para protesto', value: record?.qtdDiasProtesto },
			{ label: 'Atualização de boletos', value: LOCAL_ATUALIZACAO[record?.tpLocalAtualizacaoBoleto] ?? record?.tpLocalAtualizacaoBoleto },
			{ label: 'Assume duplicata', value: yesNo(record?.isAssumeDuplicata) },
			{ label: 'Operador padrão', value: yesNo(record?.isPadrao) },
			{ label: 'Liberado para uso', value: yesNo(record?.isLiberado) },
			{ label: 'Criado em', value: FORMAT_DATA_PT_BR(record?.created_at) },
		]}
	/>
);

export default Details;
