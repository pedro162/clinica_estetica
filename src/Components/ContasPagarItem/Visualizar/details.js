import React from 'react';
import { DetailsList } from '../../Crud/index.js';
import { FORMAT_DATA_PT_BR, FORMAT_MONEY } from '../../../functions/index.js';
import { statusItemLabel, fornecedorDoItem, filialDoItem } from '../constants.js';

const Details = ({ record, compact = false }) => (
    <DetailsList
        title={fornecedorDoItem(record)}
        items={[
            { label: 'Código', value: record?.id },
            { label: 'Conta a pagar', value: record?.conta_pagar_id },
            { label: 'Situação', value: statusItemLabel(record?.status) },
            { label: 'Valor', value: FORMAT_MONEY(record?.vrLiquido) },
            { label: 'Valor pago', value: FORMAT_MONEY(record?.vrPago) },
            { label: 'Forma de pagamento', value: record?.forma_pagamento?.name },
            ...(compact ? [] : [
                { label: 'Filial', value: filialDoItem(record) },
                { label: 'Caixa', value: record?.caixa?.name ?? record?.caixa_id },
                { label: 'Documento', value: record?.documento },
                { label: 'Juros', value: FORMAT_MONEY(record?.vrJuros) },
                { label: 'Multa / acréscimo', value: FORMAT_MONEY(record?.vrTaxa) },
                { label: 'Desconto', value: FORMAT_MONEY(record?.vrDesconto) },
                { label: 'Devolvido', value: FORMAT_MONEY(record?.vrDevolvido) },
                { label: 'Pagamento previsto', value: FORMAT_DATA_PT_BR(record?.dtPagamento) },
                { label: 'Baixa', value: FORMAT_DATA_PT_BR(record?.dtBaixa) },
                { label: 'Criado em', value: FORMAT_DATA_PT_BR(record?.created_at) },
                { label: 'Descrição', value: record?.descricao, full: true },
                { label: 'Motivo do estorno', value: record?.ds_estorno, full: true },
            ]),
        ]}
    />
);

export default Details;
