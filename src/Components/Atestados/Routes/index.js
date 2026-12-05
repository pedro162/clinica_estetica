import { buildRequest, createCrudEndpoints } from '../../../api/request.js';

/**
 * Endpoints de atestados e declarações
 * API: Admin\AtestadoController (respostas { success, data, message }).
 *  - cancelar: PUT (ds_cancelamento obrigatório). Atestado cancelado não pode ser editado.
 */
export const ATESTADOS_ENDPOINTS = {
    ...createCrudEndpoints({
        all: '/api/atestado/json',
        one: (id) => '/api/atestado/info/' + id,
        save: '/api/atestado/store',
        update: (id) => '/api/atestado/update/' + id,
        destroy: (id) => '/api/atestado/cancelar/' + id,
    }),
    cancelar: (id, data, token) => buildRequest('PUT', '/api/atestado/cancelar/' + id, { data, token }),
};
