import React from 'react'

/**
 * Monta uma mensagem de erro legível a partir da resposta da API (Laravel).
 * Suporta os formatos:
 *  - { mensagem: '...' }
 *  - { message: '...', errors: { campo: ['...'] } }   (422 - validação)
 *  - { errors: ['...'] } / { error: '...' }
 */
export const parseApiError = (json, response) => {
    if (!json) {
        return response
            ? `Erro ${response.status}${response.statusText ? ' - ' + response.statusText : ''}`
            : 'Não foi possível se comunicar com o servidor.';
    }

    if (json.errors && typeof json.errors === 'object') {
        const messages = Object.values(json.errors)
            .flat()
            .filter((msg) => typeof msg === 'string' && msg.trim().length > 0);

        if (messages.length > 0) {
            return messages.join('\n');
        }
    }

    const message = json.mensagem || json.message || json.error;
    if (typeof message === 'string' && message.trim().length > 0) {
        return message;
    }

    return 'Ocorreu um erro inesperado.';
}

const useFetch = () => {
    const [data, setData] = React.useState(null);
    const [error, setError] = React.useState(null);
    const [loading, setLoading] = React.useState(false);

    /**
     * Executa a requisição.
     * Retorna { response, json, error } — use o `error` retornado (e não o do estado)
     * para decidir o fluxo logo após o await, pois o estado ainda não foi atualizado
     * naquele momento.
     */
    const request = React.useCallback(async (url, options) => {
        let response;
        let json = null;
        let requestError = null;

        try {
            setError(null);
            setLoading(true);

            response = await fetch(url, options);

            if (response.status !== 204) {
                const text = await response.text();
                if (text) {
                    try {
                        json = JSON.parse(text);
                    } catch (e) {
                        json = null;
                    }
                }
            }

            if (!response.ok) {
                throw new Error(parseApiError(json, response));
            }

        } catch (err) {
            json = null;
            requestError = err?.message || 'Ocorreu um erro inesperado.';
            setError(requestError);
        } finally {
            setData(json)
            setLoading(false)
        }

        return { response, json, error: requestError }

    }, [])

    React.useEffect(() => {
        if (error) {
            const timer = setTimeout(() => setError(null), 10000);
            return () => clearTimeout(timer);
        }
    }, [error]);

    return {
        data, error, loading,
        request, setError
    }
}


export default useFetch
