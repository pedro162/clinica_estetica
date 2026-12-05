import { createCrudEndpoints } from '../../../api/request.js';

/**
 * Endpoints de Profissional
 * API: Admin\ProfissionalController (legado: { mensagem })
 */
export const PROFISSIONAIS_ENDPOINTS = createCrudEndpoints({
    all: '/api/profissional/json',
    one: (id) => '/api/profissional/info/' + id,
    save: '/api/profissional/store',
    update: (id) => '/api/profissional/update/' + id,
    destroy: (id) => '/api/profissional/destroy/' + id,
    destroyMethod: 'GET',
});
