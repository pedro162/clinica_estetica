import { createCrudEndpoints } from '../../../api/request.js';

/**
 * Endpoints de Serviço
 * API: Admin\V1\Service (update/destroy -> 204)
 */
export const SERVICO_ENDPOINTS = createCrudEndpoints({
    all: '/api/servico/json',
    one: (id) => '/api/servico/info/' + id,
    save: '/api/servico/store',
    update: (id) => '/api/servico/update/' + id,
    destroy: (id) => '/api/servico/destroy/' + id,
    destroyMethod: 'GET',
});
