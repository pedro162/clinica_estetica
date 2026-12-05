import { createCrudEndpoints } from '../../../api/request.js';

/**
 * Endpoints de País
 * API: Admin\V1\Country\CountryController (update/destroy -> 204)
 */
export const PAIS_ENDPOINTS = createCrudEndpoints({
    all: '/api/pais/json',
    one: (id) => '/api/pais/info/' + id,
    save: '/api/pais/store',
    update: (id) => '/api/pais/update/' + id,
    destroy: (id) => '/api/pais/destroy/' + id,
    destroyMethod: 'GET',
});
