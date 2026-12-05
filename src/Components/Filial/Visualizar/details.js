import React from 'react';
import { DetailsList } from '../../Crud/index.js';
import { FORMAT_DATA_PT_BR } from '../../../functions/index.js';

const Details = ({ record }) => (
    <DetailsList
        items={[
            { label: 'Código', value: record?.id },
            { label: 'Filial', value: record?.name_filial ?? record?.pessoa?.name },
            { label: 'Cód. pessoa', value: record?.pessoa_id },
            { label: 'CNPJ', value: record?.documento ?? record?.pessoa?.documento },
            { label: 'Criado em', value: FORMAT_DATA_PT_BR(record?.created_at) },
        ]}
    />
);

export default Details;
