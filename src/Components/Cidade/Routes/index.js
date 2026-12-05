import { createCrudEndpoints } from '../../../api/request.js';

/**
 * Endpoints de Cidade
 * API: Admin\V1\City\CityController (update/destroy -> 204)
 */
export const CIDADE_ENDPOINTS = createCrudEndpoints({
    all: '/api/cidade/json',
    one: (id) => '/api/cidade/info/' + id,
    save: '/api/cidade/store',
    update: (id) => '/api/cidade/update/' + id,
    destroy: (id) => '/api/cidade/destroy/' + id,
    destroyMethod: 'GET',
});
