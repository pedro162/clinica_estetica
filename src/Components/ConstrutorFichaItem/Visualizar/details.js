import React from 'react';
import { DetailsList } from '../../Crud/index.js';
import { FORMAT_DATA_PT_BR } from '../../../functions/index.js';
import { tipoItemLabel } from '../constants.js';

const Details = ({ record }) => (
    <DetailsList
        items={[
            { label: 'Código', value: record?.id },
            { label: 'Pergunta', value: record?.label },
            { label: 'Chave', value: record?.name },
            { label: 'Tipo', value: tipoItemLabel(record?.type) },
            { label: 'Opções', value: record?.options },
            { label: 'Valor padrão', value: record?.default_value },
            { label: 'Linha', value: record?.nr_linha },
            { label: 'Coluna', value: record?.nr_coluna },
            { label: 'Cód. grupo', value: record?.formulario_grupo_id },
            { label: 'Criado em', value: FORMAT_DATA_PT_BR(record?.created_at) },
        ]}
    />
);

export default Details;
