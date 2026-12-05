import { createCrudEndpoints } from '../../../api/request.js';

/**
 * Endpoints de Estado
 * API: Admin\EstadoController (legado: { mensagem })
 */
export const ESTADO_ENDPOINTS = createCrudEndpoints({
    all: '/api/estado/json',
    one: (id) => '/api/estado/info/' + id,
    save: '/api/estado/store',
    update: (id) => '/api/estado/update/' + id,
    destroy: (id) => '/api/estado/destroy/' + id,
    destroyMethod: 'GET',
});
