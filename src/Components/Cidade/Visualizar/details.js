import React from 'react';
import { DetailsList } from '../../Crud/index.js';
import { FORMAT_DATA_PT_BR } from '../../../functions/index.js';

const Details = ({ record }) => (
    <DetailsList
        items={[
            { label: 'Código', value: record?.id },
            { label: 'Nome', value: record?.nmCidade },
            { label: 'Sigla', value: record?.sigla },
            { label: 'Código IBGE', value: record?.cdCidade },
            { label: 'Estado', value: record?.nmEStado ?? record?.estado?.nmEStado },
            { label: 'Criado em', value: FORMAT_DATA_PT_BR(record?.created_at) },
        ]}
    />
);

export default Details;
