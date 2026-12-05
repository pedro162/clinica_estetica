import React from 'react';
import { DetailsList } from '../../Crud/index.js';
import { FORMAT_DATA_PT_BR } from '../../../functions/index.js';

const Details = ({ record }) => (
    <DetailsList
        items={[
            { label: 'Código', value: record?.id },
            { label: 'Nome', value: record?.name },
            {
                label: 'Grupos',
                full: true,
                value: (record?.grupo ?? []).length > 0
                    ? [...record.grupo]
                        .sort((a, b) => Number(a.nr_ordem) - Number(b.nr_ordem))
                        .map((grupo) => `${grupo.nr_ordem} - ${grupo.name}`)
                        .join(' | ')
                    : null,
            },
            { label: 'Criado em', value: FORMAT_DATA_PT_BR(record?.created_at) },
        ]}
    />
);

export default Details;
