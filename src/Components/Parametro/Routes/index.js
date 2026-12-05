import { createCrudEndpoints } from '../../../api/request.js';

/**
 * Endpoints de Parâmetro
 * API: Admin\ParametroController (legado: { mensagem })
 */
export const PARAMETRO_ENDPOINTS = createCrudEndpoints({
    all: '/api/parametro/json',
    one: (id) => '/api/parametro/info/' + id,
    save: '/api/parametro/store',
    update: (id) => '/api/parametro/update/' + id,
    destroy: (id) => '/api/parametro/destroy/' + id,
    destroyMethod: 'GET',
});
