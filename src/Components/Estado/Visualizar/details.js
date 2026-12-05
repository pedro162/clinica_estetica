import React from 'react';
import { DetailsList } from '../../Crud/index.js';
import { FORMAT_DATA_PT_BR } from '../../../functions/index.js';
import { yesNo } from '../../../functions/apiData.js';

const Details = ({ record }) => (
    <DetailsList
        items={[
            { label: 'Código', value: record?.id },
            { label: 'Nome', value: record?.nmEStado },
            { label: 'Sigla', value: record?.sigla },
            { label: 'Código do estado', value: record?.codEstado },
            { label: 'País', value: record?.nmPais ?? record?.pais?.nmPais },
            { label: 'Padrão', value: yesNo(record?.padrao) },
            { label: 'Criado em', value: FORMAT_DATA_PT_BR(record?.created_at) },
        ]}
    />
);

export default Details;
