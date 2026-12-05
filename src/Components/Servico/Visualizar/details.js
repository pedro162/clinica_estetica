import React from 'react';
import { DetailsList } from '../../Crud/index.js';
import { FORMAT_DATA_PT_BR } from '../../../functions/index.js';
import { FORMAT_MONEY } from '../../../functions/index.js';
import { tipoServicoLabel } from '../constants.js';

const Details = ({ record }) => (
    <DetailsList
        items={[
            { label: 'Código', value: record?.id },
            { label: 'Nome', value: record?.name },
            { label: 'Tipo', value: tipoServicoLabel(record?.type) },
            { label: 'Unidade', value: record?.unidade },
            { label: 'Valor', value: FORMAT_MONEY(record?.vrServico) },
            { label: 'Descrição', value: record?.descricao, full: true },
            { label: 'Criado em', value: FORMAT_DATA_PT_BR(record?.created_at) },
        ]}
    />
);

export default Details;
