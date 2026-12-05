import React from 'react';
import { DetailsList } from '../../Crud/index.js';
import { FORMAT_DATA_PT_BR } from '../../../functions/index.js';
import { tipoParametroLabel } from '../constants.js';

const Details = ({ record }) => (
    <DetailsList
        items={[
            { label: 'Código', value: record?.id },
            { label: 'Parâmetro', value: record?.name },
            { label: 'Tipo', value: tipoParametroLabel(record?.type) },
            { label: 'Valor mínimo', value: record?.vrMin },
            { label: 'Valor máximo', value: record?.vrMax },
            { label: 'Criado em', value: FORMAT_DATA_PT_BR(record?.created_at) },
        ]}
    />
);

export default Details;
