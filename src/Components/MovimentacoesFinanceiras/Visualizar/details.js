import React from 'react';
import { DetailsList } from '../../Crud/index.js';
import { FORMAT_DATA_PT_BR, FORMAT_MONEY } from '../../../functions/index.js';
import { yesNo } from '../../../functions/apiData.js';
import { tipoMovimentacaoLabel, referenciaLabel } from '../constants.js';

const Details = ({ record }) => (
    <DetailsList
        items={[
            { label: 'Código', value: record?.id },
            { label: 'Data', value: FORMAT_DATA_PT_BR(record?.created_at) },
            { label: 'Caixa', value: record?.caixa_name ?? record?.caixa?.name ?? record?.caixa_id },
            { label: 'Tipo', value: tipoMovimentacaoLabel(record?.tp_movimentacao) },
            { label: 'Valor', value: FORMAT_MONEY(Math.abs(Number(record?.vr_movimentacao) || 0)) },
            { label: 'Saldo anterior', value: FORMAT_MONEY(record?.vr_saldo_anterior) },
            { label: 'Saldo após', value: FORMAT_MONEY(record?.vr_saldo) },
            { label: 'Conciliado', value: yesNo(record?.conciliado) },
            { label: 'Estornado', value: yesNo(record?.estornado) },
            { label: 'Origem', value: record?.referencia ? `${referenciaLabel(record.referencia)} nº ${record.referencia_id}` : '-' },
            { label: 'Sub-origem', value: record?.sub_referencia ? `${referenciaLabel(record.sub_referencia)} nº ${record.sub_referencia_id}` : '-' },
            { label: 'Histórico', value: record?.historico, full: true },
        ]}
    />
);

export default Details;
