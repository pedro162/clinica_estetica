import { createCrudEndpoints } from '../../../api/request.js';

/**
 * Endpoints de Bandeira de cartão
 * API: Admin\V1\CreditCardBrand\CreditCardBrandController
 */
export const BANDEIRA_CARTAO_ENDPOINTS = createCrudEndpoints({
    all: '/api/bandeiras-cartoes/json',
    one: (id) => '/api/bandeiras-cartoes/info/' + id,
    save: '/api/bandeiras-cartoes/store',
    update: (id) => '/api/bandeiras-cartoes/update/' + id,
    destroy: (id) => '/api/bandeiras-cartoes/destroy/' + id,
    destroyMethod: 'GET',
});

// Nomes legados (usados em OrdemServico e api/endpoints/index.js)
export const BANDEIRA_CARTAO_ALL_POST = BANDEIRA_CARTAO_ENDPOINTS.all;
export const BANDEIRA_CARTAO_ONE_GET = BANDEIRA_CARTAO_ENDPOINTS.one;
export const BANDEIRA_CARTAO_SAVE_POST = BANDEIRA_CARTAO_ENDPOINTS.save;
export const BANDEIRA_CARTAO_UPDATE_POST = BANDEIRA_CARTAO_ENDPOINTS.update;
export const BANDEIRA_CARTAO_DELETE_POST = BANDEIRA_CARTAO_ENDPOINTS.destroy;
