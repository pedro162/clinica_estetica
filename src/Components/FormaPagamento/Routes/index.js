import { createCrudEndpoints } from '../../../api/request.js';

/**
 * Endpoints de Forma de pagamento
 * API: Admin\V1\PaymentMethod\PaymentMethodController
 *  - update/destroy retornam 204 (sem corpo)
 */
export const FORMA_PAGAMENTO_ENDPOINTS = createCrudEndpoints({
    all: '/api/forma_pagamento/json',
    one: (id) => '/api/forma_pagamento/info/' + id,
    save: '/api/forma_pagamento/store',
    update: (id) => '/api/forma_pagamento/update/' + id,
    destroy: (id) => '/api/forma_pagamento/destroy/' + id,
    destroyMethod: 'GET',
});
