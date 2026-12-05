import { createCrudEndpoints } from '../../../api/request.js';

/**
 * Endpoints de Filial
 * API: Admin\FilialController (legado: { mensagem })
 */
export const FILIAL_ENDPOINTS = createCrudEndpoints({
    all: '/api/filial/json',
    one: (id) => '/api/filial/info/' + id,
    save: '/api/filial/store',
    update: (id) => '/api/filial/update/' + id,
    destroy: (id) => '/api/filial/destroy/' + id,
    destroyMethod: 'GET',
});
