import { buildRequest } from '../../api/request.js';

/**
 * API: Admin\DocumentoEmitidoController
 *  - compartilhar: guarda o documento e devolve { url, expires_at }; no canal "email"
 *    também envia o e-mail pelo servidor. Campos: tipo, referencia, referencia_id,
 *    pessoa_id, titulo, html, canal (email|whatsapp|link), destino, assunto, mensagem, dias_validade.
 */
export const DOCUMENTOS_ENDPOINTS = {
    compartilhar: (data, token) => buildRequest('POST', '/api/documentos/compartilhar', { data, token }),
};
