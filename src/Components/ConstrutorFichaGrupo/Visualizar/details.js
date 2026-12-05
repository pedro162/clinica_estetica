import React from 'react';
import { DetailsList } from '../../Crud/index.js';
import { FORMAT_DATA_PT_BR } from '../../../functions/index.js';
import { tipoItemLabel } from '../../ConstrutorFichaItem/constants.js';

const Details = ({ record }) => (
    <DetailsList
        items={[
            { label: 'Código', value: record?.id },
            { label: 'Nome', value: record?.name },
            { label: 'Ordem', value: record?.nr_ordem },
            { label: 'Cód. ficha', value: record?.formulario_id },
            {
                label: 'Itens',
                full: true,
                value: (record?.item ?? []).length > 0
                    ? record.item.map((item) => `${item.label} (${tipoItemLabel(item.type)})`).join(' | ')
                    : null,
            },
            { label: 'Criado em', value: FORMAT_DATA_PT_BR(record?.created_at) },
        ]}
    />
);

export default Details;
