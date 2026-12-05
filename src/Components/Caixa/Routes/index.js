import { createCrudEndpoints } from '../../../api/request.js';

/**
 * Endpoints de Caixa
 * API: Admin\V1\Cashier\CashierController (update/destroy -> 204)
 */
export const CAIXA_ENDPOINTS = createCrudEndpoints({
    all: '/api/caixa/json',
    one: (id) => '/api/caixa/info/' + id,
    save: '/api/caixa/store',
    update: (id) => '/api/caixa/update/' + id,
    destroy: (id) => '/api/caixa/destroy/' + id,
    destroyMethod: 'GET',
});
