import React from 'react';
import { DetailsList } from '../../Crud/index.js';
import { FORMAT_DATA_PT_BR } from '../../../functions/index.js';
import { yesNo } from '../../../functions/apiData.js';

const Details = ({ record }) => (
    <DetailsList
        items={[
            { label: 'Código', value: record?.id },
            { label: 'Cliente', value: record?.pessoa?.name ?? record?.pessoa_id },
            { label: 'Ficha', value: record?.formulario?.name },
            { label: 'Profissional', value: record?.profissional?.pessoa?.name ?? record?.profissional_id },
            { label: 'Sigilosa', value: yesNo(record?.sigiloso) },
            { label: 'Status', value: record?.status },
            { label: 'Observação', value: record?.observacao, full: true },
            ...(record?.resposta ?? [])
                .filter((resposta) => resposta?.formitem)
                .map((resposta) => ({ label: resposta.formitem.label || resposta.formitem.name, value: resposta.resposta })),
            { label: 'Criado em', value: FORMAT_DATA_PT_BR(record?.created_at) },
        ]}
    />
);

export default Details;
