import React from 'react';
import { ReciboModal, companyFromFilial } from '../../Documento/index.js';
import { CONTAS_PAGAR_ITEM_ENDPOINTS } from '../../ContasPagarItem/Routes/index.js';
import { CONTAS_PAGAR_ENDPOINTS } from '../Routes/index.js';
import ReciboDocumento, { dataPagamento } from './ReciboDocumento.js';

/**
 * Recibo de pagamento do contas a pagar, para o beneficiário assinar
 * (visualizar, imprimir e baixar PDF).
 *  - <Recibo contaPagarId={id} />                 -> todos os pagamentos da conta
 *  - <Recibo contaPagarId={id} itemId={baixaId} /> -> somente um pagamento
 */
const Recibo = ({ contaPagarId, itemId, onClose }) => (
    <ReciboModal
        contaId={contaPagarId}
        itemId={itemId}
        fetchConta={CONTAS_PAGAR_ENDPOINTS.one}
        fetchItens={CONTAS_PAGAR_ITEM_ENDPOINTS.all}
        filtroConta="conta_pagar_id"
        dataPagamento={dataPagamento}
        renderDocumento={(props) => <ReciboDocumento {...props} />}
        fileName={(conta) => `Recibo pagamento ${contaPagarId}${itemId ? `-${itemId}` : ''} - ${conta?.pessoa?.name ?? 'beneficiario'}`}
        title={(conta) => `Recibo de pagamento · conta a pagar nº ${contaPagarId}${conta?.pessoa?.name ? ` · ${conta.pessoa.name}` : ''}`}
        share={(conta) => ({
            tipo: 'recibo_pagar',
            referencia: 'conta_pagars',
            referencia_id: conta.id,
            pessoa: conta.pessoa,
            titulo: `Recibo de pagamento nº P${contaPagarId}${itemId ? `-${itemId}` : ''}`,
            empresa: companyFromFilial(conta.filial).name,
        })}
        onClose={onClose}
    />
);

export default Recibo;
