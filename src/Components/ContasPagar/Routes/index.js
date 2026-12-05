import { buildRequest, createCrudEndpoints } from '../../../api/request.js';

/**
 * Endpoints de contas a pagar
 * API: Admin\V1\AccountPayable\AccountPayableController (respostas { success, data, message }).
 *  - store: gera uma conta por parcela do plano; com caixa_id paga à vista na hora.
 *  - baixar: POST /api/pagar/baixar/{id} — caixa_id e ds_observacao obrigatórios; vr_pago ou vr_final.
 *  - destroy: DELETE (somente aberta e sem pagamentos).
 *  - O estorno é feito por pagamento (ContasPagarItem).
 */
export const CONTAS_PAGAR_ENDPOINTS = {
    ...createCrudEndpoints({
        all: '/api/pagar/json',
        one: (id) => '/api/pagar/info/' + id,
        save: '/api/pagar/store',
        update: (id) => '/api/pagar/update/' + id,
        destroy: (id) => '/api/pagar/destroy/' + id,
    }),
    baixar: (id, data, token) => buildRequest('POST', '/api/pagar/baixar/' + id, { data, token }),
};
