import { createCrudEndpoints } from '../../../api/request.js';

/**
 * Endpoints de Item da ficha
 * API: Admin\FormularioItenController (legado: { mensagem }). Itens são criados pela tela de grupos.
 */
export const CONSTRUTOR_FICHA_ITEM_ENDPOINTS = createCrudEndpoints({
    all: '/api/formulario/item/json',
    one: (id) => '/api/formulario/item/info/' + id,
    save: '/api/formulario/item/store',
    update: (id) => '/api/formulario/item/update/' + id,
    destroy: (id) => '/api/formulario/item/destroy/' + id,
    destroyMethod: 'GET',
});
