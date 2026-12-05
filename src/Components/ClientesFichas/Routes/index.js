import { createCrudEndpoints } from '../../../api/request.js';

/**
 * Endpoints de fichas de clientes (formulário preenchido)
 * API: Admin\\PessoaFichaController (legado: { mensagem }; info traz pessoa, profissional, formulario e resposta[].formitem)
 * O questionário é enviado como { [chave_do_item]: { value } }.
 */
export const CLIENTES_FICHAS_ENDPOINTS = createCrudEndpoints({
    all: '/api/formulario/pessoa/json',
    one: (id) => '/api/formulario/pessoa/info/' + id,
    save: '/api/formulario/pessoa/store',
    update: (id) => '/api/formulario/pessoa/update/' + id,
    destroy: (id) => '/api/formulario/pessoa/destroy/' + id,
    destroyMethod: 'GET',
});
