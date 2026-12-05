import { createCrudEndpoints } from '../../../api/request.js';

/**
 * Endpoints de Operador financeiro
 * API: Admin\V1\FinancialOperator\FinancialOperatorController
 */
export const OPERADOR_FINANCEIRO_ENDPOINTS = createCrudEndpoints({
    all: '/api/operador_financeiro/json',
    one: (id) => '/api/operador_financeiro/info/' + id,
    save: '/api/operador_financeiro/store',
    update: (id) => '/api/operador_financeiro/update/' + id,
    destroy: (id) => '/api/operador_financeiro/destroy/' + id,
    destroyMethod: 'GET',
});
