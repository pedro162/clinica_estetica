import { buildRequest } from '../../../api/request.js';

/**
 * Endpoints de movimentações financeiras (somente leitura).
 * API: Admin\MovimentacoesFinanceirasController — respostas no formato { mensagem }.
 * As movimentações são geradas pela própria API (baixas, estornos, transferências).
 */
export const MOVIMENTACOES_ENDPOINTS = {
    all: (data, token) => buildRequest('POST', '/api/financeiro/movimentacoes/json', { data, token }),
    one: (id, token) => buildRequest('GET', '/api/financeiro/movimentacoes/info/' + id, { token }),
};
