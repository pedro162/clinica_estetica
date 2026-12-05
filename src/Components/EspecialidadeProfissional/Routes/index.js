import { createCrudEndpoints } from '../../../api/request.js';

/**
 * Endpoints de Especialidade
 * API: Admin\EspecialidadeController (legado: { mensagem })
 */
export const ESPECIALIDADE_ENDPOINTS = createCrudEndpoints({
    all: '/api/especialidade/json',
    one: (id) => '/api/especialidade/info/' + id,
    save: '/api/especialidade/store',
    update: (id) => '/api/especialidade/update/' + id,
    destroy: (id) => '/api/especialidade/destroy/' + id,
    destroyMethod: 'GET',
});
