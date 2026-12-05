import { createCrudEndpoints } from '../../../api/request.js';

/**
 * Endpoints de Motivo de cancelamento de OS
 * API: Admin\V1\WorkOrder\CancelingMotive\*Controller (rotas REST em api_en.php)
 * Obs.: a exclusão é DELETE /v1/work-order-canceling-motives/{id}
 *       (antes era feito um GET na rota de "show", que não excluía nada).
 */
export const OS_MOTIVO_CANCELAMENTO_ENDPOINTS = createCrudEndpoints({
    all: '/api/v1/work-order-canceling-motives-search',
    one: (id) => '/api/v1/work-order-canceling-motives/' + id,
    save: '/api/v1/work-order-canceling-motives',
    update: (id) => '/api/v1/work-order-canceling-motives/' + id,
    destroy: (id) => '/api/v1/work-order-canceling-motives/' + id,
    destroyMethod: 'DELETE',
});
