import { createCrudEndpoints } from '../../../api/request.js';

/**
 * Endpoints de Categoria de evento
 * API: /api/categoria/evento (atenção: rota ainda não existe na API)
 */
export const CATEGORIA_EVENTO_ENDPOINTS = createCrudEndpoints({
    all: '/api/categoria/evento/json',
    one: (id) => '/api/categoria/evento/info/' + id,
    save: '/api/categoria/evento/store',
    update: (id) => '/api/categoria/evento/update/' + id,
    destroy: (id) => '/api/categoria/evento/destroy/' + id,
    destroyMethod: 'GET',
});
