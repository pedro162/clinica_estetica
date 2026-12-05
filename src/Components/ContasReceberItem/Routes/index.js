import { buildRequest, createCrudEndpoints } from '../../../api/request.js';

/**
 * Endpoints das parcelas/baixas do contas a receber
 * API: Admin\V1\AccountReceivableItem\AccountReceivableItemController (respostas { success, data }).
 *  - baixar:   PUT /api/receber/item/baixar/{id}  (caixa_id)
 *  - estornar: PUT /api/receber/item/{id}/estornar (caixa_id e descricao obrigatórios) -> 204
 */
export const CONTAS_RECEBER_ITEM_ENDPOINTS = {
    ...createCrudEndpoints({
        all: '/api/receber/item/json',
        one: (id) => '/api/receber/item/info/' + id,
        save: '/api/receber/item/store',
        update: (id) => '/api/receber/item/update/' + id,
        destroy: (id) => '/api/receber/item/destroy/' + id,
        destroyMethod: 'GET',
    }),
    baixar: (id, data, token) => buildRequest('PUT', '/api/receber/item/baixar/' + id, { data, token }),
    estornar: (id, data, token) => buildRequest('PUT', '/api/receber/item/' + id + '/estornar', { data, token }),
};
