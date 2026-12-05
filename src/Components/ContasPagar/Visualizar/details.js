import React from 'react';
import { DetailsList } from '../../Crud/index.js';
import { FORMAT_DATA_PT_BR, FORMAT_MONEY } from '../../../functions/index.js';
import { statusContaPagarLabel, categoriaLabel, saldoAberto } from '../constants.js';

const Details = ({ record }) => (
    <DetailsList
        title={record?.pessoa?.name}
        items={[
            { label: 'Código', value: record?.id },
            { label: 'Situação', value: statusContaPagarLabel(record?.status) },
            { label: 'Fornecedor', value: record?.pessoa?.name ?? record?.pessoa_id },
            { label: 'Filial', value: record?.filial?.pessoa?.name ?? record?.filial?.name ?? record?.filial_id },
            { label: 'Categoria', value: categoriaLabel(record?.categoria) },
            { label: 'Documento', value: record?.documento },
            { label: 'Forma de pagamento', value: record?.forma_pagamento?.name },
            { label: 'Plano de pagamento', value: record?.plano_pagamento?.name },
            { label: 'Operador financeiro', value: record?.operador_financeiro?.name },
            { label: 'Valor', value: FORMAT_MONEY(record?.vrLiquido) },
            { label: 'Principal pago', value: FORMAT_MONEY(record?.vrPago) },
            { label: 'Em aberto', value: FORMAT_MONEY(saldoAberto(record)) },
            { label: 'Juros', value: FORMAT_MONEY(record?.vrJuros) },
            { label: 'Multa / acréscimo', value: FORMAT_MONEY(record?.vrTaxa) },
            { label: 'Desconto', value: FORMAT_MONEY(record?.vrDesconto) },
            { label: 'Devolvido', value: FORMAT_MONEY(record?.vrDevolvido) },
            { label: 'Vencimento original', value: FORMAT_DATA_PT_BR(record?.dtVencimentoOriginal) },
            { label: 'Vencimento', value: FORMAT_DATA_PT_BR(record?.dtVencimento) },
            { label: 'Origem', value: record?.referencia ? `${record.referencia} nº ${record.referencia_id}` : '-' },
            { label: 'Criado em', value: FORMAT_DATA_PT_BR(record?.created_at) },
            { label: 'Descrição', value: record?.descricao, full: true },
        ]}
    />
);

export default Details;
