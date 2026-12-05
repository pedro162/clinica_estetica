import React from 'react';
import { formatDocumento, enderecoPrincipal } from '../../Clientes/constants.js';
import { ReciboBase, companyFromFilial } from '../../Documento/index.js';
import { saldoAberto, categoriaLabel } from '../constants.js';

/** Data em que o pagamento saiu do caixa. */
export const dataPagamento = (item) => item?.dtBaixa ?? item?.dtPagamento ?? item?.updated_at;

/**
 * Recibo de pagamento de um contas a pagar: a clínica (filial) paga e o
 * beneficiário (fornecedor, prestador, funcionário...) assina dando quitação.
 * A via assinada fica com a clínica para controle.
 *  - conta: registro de /pagar/info (com pessoa e filial)
 *  - pagamentos: baixas pagas que o recibo comprova
 *  - parcial: true quando o recibo é de uma única baixa
 */
const ReciboDocumento = ({ conta, pagamentos = [], parcial = false }) => {
    const company = companyFromFilial(conta?.filial);
    const categoria = conta?.categoria ? categoriaLabel(conta.categoria) : '';
    const detalhes = [`conta a pagar nº ${conta?.id}`, categoria, conta?.documento ? `documento ${conta.documento}` : ''].filter(Boolean).join(', ');

    return (
        <ReciboBase
            numero={parcial && pagamentos.length === 1 ? `P${conta?.id}-${pagamentos[0].id}` : `P${conta?.id}`}
            badge="Pagamento"
            company={company}
            recebedor={{ name: conta?.pessoa?.name, documento: conta?.pessoa?.documento ? formatDocumento(conta.pessoa.documento) : '' }}
            pagador={{ name: company.name, documento: company.document }}
            referente={`${conta?.descricao || 'pagamento'} (${detalhes})`}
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
            assinaturaComDados={true}
        />
    );
};

export default ReciboDocumento;
