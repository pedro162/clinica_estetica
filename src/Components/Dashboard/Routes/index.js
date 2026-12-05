import { buildRequest } from '../../../api/request.js';

/**
 * Endpoint do painel de indicadores
 * API: Admin\V1\Dashboard\DashboardController (GET|POST /api/dashboard/indicadores).
 *  - filtros: dt_inicio, dt_fim (Y-m-d, máx. 366 dias) e filial_id; padrão = mês atual.
 *  - usuários externos recebem 403.
 */
export const DASHBOARD_ENDPOINTS = {
    indicadores: (data, token) => buildRequest('POST', '/api/dashboard/indicadores', { data, token }),
};
