import { createCrudEndpoints } from '../../../api/request.js';

/**
 * Endpoints de Grupo da ficha
 * API: Admin\FormularioGrupoController (legado: { mensagem }; info traz `item`)
 */
export const CONSTRUTOR_FICHA_GRUPO_ENDPOINTS = createCrudEndpoints({
    all: '/api/formulario/grupo/json',
    one: (id) => '/api/formulario/grupo/info/' + id,
    save: '/api/formulario/grupo/store',
    update: (id) => '/api/formulario/grupo/update/' + id,
    destroy: (id) => '/api/formulario/grupo/destroy/' + id,
    destroyMethod: 'GET',
});
