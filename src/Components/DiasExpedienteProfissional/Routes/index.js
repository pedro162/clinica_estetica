import { createCrudEndpoints } from '../../../api/request.js';

/**
 * Endpoints de Dia de expediente
 * API: Admin\ProfissionalDiaExpedienteController (legado: { mensagem })
 */
export const DIAS_EXPEDIENTE_ENDPOINTS = createCrudEndpoints({
    all: '/api/profissional/dia/exprediente/json',
    one: (id) => '/api/profissional/dia/exprediente/info/' + id,
    save: '/api/profissional/dia/exprediente/store',
    update: (id) => '/api/profissional/dia/exprediente/update/' + id,
    destroy: (id) => '/api/profissional/dia/exprediente/destroy/' + id,
    destroyMethod: 'GET',
});
