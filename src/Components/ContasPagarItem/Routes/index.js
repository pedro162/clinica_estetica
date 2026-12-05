import { buildRequest, createCrudEndpoints } from '../../../api/request.js';

/**
 * Endpoints dos pagamentos do contas a pagar
 * API: Admin\V1\AccountPayableItem\AccountPayableItemController (respostas { success, data, message }).
 *  - baixar:   PUT /api/pagar/item/baixar/{id}   (caixa_id) — o valor sai do caixa
 *  - estornar: PUT /api/pagar/item/{id}/estornar (caixa_id e descricao obrigatórios) -> 204; o valor volta ao caixa
 *  - destroy:  DELETE, somente pagamento programado (aberto)
 */
export const CONTAS_PAGAR_ITEM_ENDPOINTS = {
    ...createCrudEndpoints({
        all: '/api/pagar/item/json',
        one: (id) => '/api/pagar/item/info/' + id,
        save: '/api/pagar/item/store',
        update: (id) => '/api/pagar/item/update/' + id,
        destroy: (id) => '/api/pagar/item/destroy/' + id,
    }),
    baixar: (id, data, token) => buildRequest('PUT', '/api/pagar/item/baixar/' + id, { data, token }),
    estornar: (id, data, token) => buildRequest('PUT', '/api/pagar/item/' + id + '/estornar', { data, token }),
};
