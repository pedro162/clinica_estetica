import React from 'react';
import { ReciboModal, companyFromFilial } from '../../Documento/index.js';
import { CONTAS_RECEBER_ITEM_ENDPOINTS } from '../../ContasReceberItem/Routes/index.js';
import { CONTAS_RECEBER_ENDPOINTS } from '../Routes/index.js';
import ReciboDocumento, { dataPagamento } from './ReciboDocumento.js';

/**
 * Recibo de pagamento do contas a receber (visualizar, imprimir e baixar PDF).
 *  - <Recibo contaReceberId={id} />                 -> todos os pagamentos da conta
 *  - <Recibo contaReceberId={id} itemId={baixaId} /> -> somente uma baixa
 */
const Recibo = ({ contaReceberId, itemId, onClose }) => (
    <ReciboModal
        contaId={contaReceberId}
        itemId={itemId}
        fetchConta={CONTAS_RECEBER_ENDPOINTS.one}
        fetchItens={CONTAS_RECEBER_ITEM_ENDPOINTS.all}
        filtroConta="conta_receber_id"
        dataPagamento={dataPagamento}
        renderDocumento={(props) => <ReciboDocumento {...props} />}
        fileName={(conta) => `Recibo ${contaReceberId}${itemId ? `-${itemId}` : ''} - ${conta?.pessoa?.name ?? 'cliente'}`}
        title={(conta) => `Recibo · conta a receber nº ${contaReceberId}${conta?.pessoa?.name ? ` · ${conta.pessoa.name}` : ''}`}
        share={(conta) => ({
            tipo: 'recibo_receber',
            referencia: 'conta_recebers',
            referencia_id: conta.id,
            pessoa: conta.pessoa,
            titulo: `Recibo nº ${contaReceberId}${itemId ? `-${itemId}` : ''}`,
            empresa: companyFromFilial(conta.filial).name,
        })}
        onClose={onClose}
    />
);

export default Recibo;
