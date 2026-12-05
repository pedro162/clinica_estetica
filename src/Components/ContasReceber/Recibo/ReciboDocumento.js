import React from 'react';
import { formatDocumento, enderecoPrincipal } from '../../Clientes/constants.js';
import { ReciboBase, companyFromFilial } from '../../Documento/index.js';
import { saldoAberto } from '../constants.js';

const REFERENCIAS = { atendimentos: 'atendimento', ordem_servicos: 'ordem de serviço' };

export const dataPagamento = (item) => item?.dtPagamento ?? item?.dtBaixa ?? item?.updated_at;

/**
 * Recibo de pagamento de um contas a receber: a clínica (filial) recebe do cliente.
 *  - conta: registro de /receber/info (com pessoa e filial)
 *  - pagamentos: baixas pagas que o recibo comprova
 *  - parcial: true quando o recibo é de uma única baixa
 */
const ReciboDocumento = ({ conta, pagamentos = [], parcial = false }) => {
    const company = companyFromFilial(conta?.filial);
    const origem = conta?.referencia && REFERENCIAS[conta.referencia] ? ` (${REFERENCIAS[conta.referencia]} nº ${conta.referencia_id})` : '';

    return (
        <ReciboBase
            numero={parcial && pagamentos.length === 1 ? `${conta?.id}-${pagamentos[0].id}` : conta?.id}
            company={company}
            recebedor={{ name: company.name, documento: company.document }}
            pagador={{ name: conta?.pessoa?.name ?? 'cliente', documento: conta?.pessoa?.documento ? formatDocumento(conta.pessoa.documento) : '' }}
            referente={`${conta?.descricao || `conta a receber nº ${conta?.id}`}${origem}`}
            pagamentos={pagamentos.map((item) => ({
                id: item.id,
                data: dataPagamento(item),
                forma: item.forma_pagamento?.name ?? conta?.forma_pagamento?.name,
                descricao: item.descricao || item.documento,
                vrPago: item.vrPago,
            }))}
            saldo={parcial ? 0 : saldoAberto(conta)}
            vencimentoSaldo={conta?.dtVencimento}
            cidade={enderecoPrincipal(conta?.filial?.pessoa)?.cidade}
        />
    );
};

export default ReciboDocumento;
