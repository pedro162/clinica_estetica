import { createCrudEndpoints } from '../../../api/request.js';

/**
 * Endpoints de Vendedor (RCA)
 * API: Admin\V1\Seller\*Controller
 */
export const VENDEDOR_ENDPOINTS = createCrudEndpoints({
    all: '/api/rca/json',
    one: (id) => '/api/v1/sellers/' + id,
    save: '/api/v1/sellers',
    update: (id) => '/api/v1/sellers/' + id,
    destroy: (id) => '/api/rca/destroy/' + id,
    destroyMethod: 'GET',
});
