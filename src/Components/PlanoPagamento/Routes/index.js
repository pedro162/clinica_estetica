import { createCrudEndpoints } from '../../../api/request.js';

/**
 * Endpoints de Plano de pagamento
 * API: Admin\V1\PaymentPlan\PaymentPlanController
 */
export const PLANO_PAGAMENTO_ENDPOINTS = createCrudEndpoints({
    all: '/api/plano_pagamento/json',
    one: (id) => '/api/plano_pagamento/info/' + id,
    save: '/api/plano_pagamento/store',
    update: (id) => '/api/plano_pagamento/update/' + id,
    destroy: (id) => '/api/plano_pagamento/destroy/' + id,
    destroyMethod: 'GET',
});
