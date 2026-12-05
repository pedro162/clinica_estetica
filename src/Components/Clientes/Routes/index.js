import { createCrudEndpoints } from '../../../api/request.js';

/**
 * Endpoints de clientes (pessoas)
 * API: Admin\\V1\\Person\\PersonController (show traz logradouro, telefone e grupo; update -> 204)
 */
export const CLIENTES_ENDPOINTS = createCrudEndpoints({
    all: '/api/pessoa/json',
    one: (id) => '/api/pessoa/info/' + id,
    save: '/api/pessoa/store',
    update: (id) => '/api/pessoa/update/' + id,
    destroy: (id) => '/api/pessoa/destroy/' + id,
    destroyMethod: 'GET',
});
