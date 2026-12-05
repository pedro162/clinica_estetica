import { BASE_URL } from './endpoints/geral.js';

/**
 * Fábrica de requisições para a API.
 * Substitui o bloco repetido de Headers/options de cada endpoint.
 *
 * Ex.: buildRequest('PUT', '/api/forma_pagamento/update/' + id, { data, token })
 * Retorna { url, options } — mesmo formato esperado por useFetch().request.
 */
export const buildRequest = (method, path, { data, token } = {}) => {
    const headers = new Headers();

    headers.append('Content-Type', 'application/json; charset=UTF-8');
    headers.append('accept', 'application/json');

    if (token) {
        headers.append('Authorization', 'Bearer ' + token);
    }

    const options = {
        method,
        headers,
        mode: 'cors',
        cache: 'no-store',
    };

    if (data !== undefined && method !== 'GET' && method !== 'HEAD') {
        options.body = JSON.stringify(data);
    }

    return {
        url: BASE_URL + path,
        options,
    };
};

/**
 * Cria o conjunto padrão de endpoints CRUD de um recurso.
 *
 * Ex.: const endpoints = createCrudEndpoints({
 *          all:     '/api/forma_pagamento/json',
 *          one:     (id) => '/api/forma_pagamento/info/' + id,
 *          save:    '/api/forma_pagamento/store',
 *          update:  (id) => '/api/forma_pagamento/update/' + id,
 *          destroy: (id) => '/api/forma_pagamento/destroy/' + id,
 *          destroyMethod: 'GET',
 *      })
 */
export const createCrudEndpoints = ({
    all, one, save, update, destroy,
    allMethod = 'POST',
    saveMethod = 'POST',
    updateMethod = 'PUT',
    destroyMethod = 'DELETE',
}) => ({
    all: (data, token) => buildRequest(allMethod, all, { data, token }),
    one: (id, token) => buildRequest('GET', one(id), { token }),
    save: (data, token) => buildRequest(saveMethod, save, { data, token }),
    update: (id, data, token) => buildRequest(updateMethod, update(id), { data, token }),
    destroy: (id, token) => buildRequest(destroyMethod, destroy(id), { token }),
});
