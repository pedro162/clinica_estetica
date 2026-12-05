import { buildRequest, createCrudEndpoints } from '../../../api/request.js';

/**
 * Endpoints de contas a receber
 * API: Admin\V1\AccountReceivable\AccountReceivableController (respostas { success, data }).
 *  - baixar: POST /api/receber/baixar/{id} (payOff) — ds_observacao obrigatório.
 *  - Não existe rota de estorno do cabeçalho: o estorno é feito por parcela/baixa (ContasReceberItem).
 */
export const CONTAS_RECEBER_ENDPOINTS = {
    ...createCrudEndpoints({
        all: '/api/receber/json',
        one: (id) => '/api/receber/info/' + id,
        save: '/api/receber/store',
        update: (id) => '/api/receber/update/' + id,
        destroy: (id) => '/api/receber/destroy/' + id,
        destroyMethod: 'GET',
    }),
    baixar: (id, data, token) => buildRequest('POST', '/api/receber/baixar/' + id, { data, token }),
};
