import { createCrudEndpoints, buildRequest } from '../../../api/request.js';

/**
 * Endpoints de atendimentos (consultas)
 * API: Admin\\AtendimentoController (legado: { mensagem })
 */
export const CONSULTA_ENDPOINTS = {
    ...createCrudEndpoints({
        all: '/api/atendimento/json',
        one: (id) => '/api/atendimento/info/' + id,
        save: '/api/atendimento/store',
        update: (id) => '/api/atendimento/update/' + id,
        destroy: (id) => '/api/atendimento/destroy/' + id,
        destroyMethod: 'GET',
    }),
    /** Atenção: a rota existe, mas o método `cancelar` ainda não foi implementado no AtendimentoController da API. */
    cancel: (id, data, token) => buildRequest('PUT', '/api/atendimento/cancelar/' + id, { data, token }),
};
