import { createCrudEndpoints } from '../../../api/request.js';

/**
 * Endpoints de Ficha
 * API: Admin\FormularioController (legado: { mensagem }; info traz `grupo`)
 */
export const CONSTRUTOR_FICHA_ENDPOINTS = createCrudEndpoints({
    all: '/api/formulario/json',
    one: (id) => '/api/formulario/info/' + id,
    save: '/api/formulario/store',
    update: (id) => '/api/formulario/update/' + id,
    destroy: (id) => '/api/formulario/destroy/' + id,
    destroyMethod: 'GET',
});
