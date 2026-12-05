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
    /** Cancela (ds_cancelamento obrigatório) e libera o horário do profissional. */
    cancel: (id, data, token) => buildRequest('PUT', '/api/atendimento/cancelar/' + id, { data, token }),
    /** Conclui o atendimento (status "finalizado") com os valores cobrados: vr_atendimento, vr_desconto, vr_acrescimo, ds_conclusao. */
    finish: (id, data, token) => buildRequest('PUT', '/api/atendimento/finalizar/' + id, { data, token }),
};
