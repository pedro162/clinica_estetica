import { createCrudEndpoints } from '../../../api/request.js';

/**
 * Endpoints de Grupo
 * API: Admin\GrupoController (legado: { mensagem })
 */
export const GRUPOS_ENDPOINTS = createCrudEndpoints({
    all: '/api/grupo/json',
    one: (id) => '/api/grupo/info/' + id,
    save: '/api/grupo/store',
    update: (id) => '/api/grupo/update/' + id,
    destroy: (id) => '/api/grupo/destroy/' + id,
    destroyMethod: 'GET',
});
