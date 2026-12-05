import React from 'react';
import { DetailsList } from '../../Crud/index.js';
import { FORMAT_DATA_PT_BR } from '../../../functions/index.js';
import { FORMAT_MONEY } from '../../../functions/index.js';
import { yesNo } from '../../../functions/apiData.js';
import { tipoCaixaLabel, statusAberturaLabel, statusBloqueioLabel } from '../constants.js';

const Details = ({ record }) => (
    <DetailsList
        items={[
            { label: 'Código', value: record?.id },
            { label: 'Nome', value: record?.name },
            { label: 'Tipo', value: tipoCaixaLabel(record?.type) },
            { label: 'Filial', value: record?.filial?.name_filial ?? record?.filial_id },
            { label: 'Saldo', value: FORMAT_MONEY(record?.vrSaldo) },
            { label: 'Valor mínimo', value: FORMAT_MONEY(record?.vrMin) },
            { label: 'Valor máximo', value: FORMAT_MONEY(record?.vrMax) },
            { label: 'Abertura', value: statusAberturaLabel(record?.status_abertura) },
            { label: 'Bloqueio', value: statusBloqueioLabel(record?.status_bloqueio) },
            { label: 'Aceita transferência', value: yesNo(record?.aceita_transferencia) },
            { label: 'Criado em', value: FORMAT_DATA_PT_BR(record?.created_at) },
        ]}
    />
);

export default Details;
