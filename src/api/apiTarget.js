/**
 * Endereço da API, definido por variáveis de ambiente (.env / .env.local):
 *
 *   REACT_APP_API_MODE=original   -> usa REACT_APP_API_URL (padrão: IP fixo da rede)
 *   REACT_APP_API_MODE=ngrok      -> usa REACT_APP_API_NGROK_URL
 *
 * Alterou o .env? Reinicie o front (npm start / docker restart clinica_estetica).
 */
const trimUrl = (value) => String(value ?? '').trim().replace(/\/+$/, '');

export const ORIGINAL_API_URL = trimUrl(process.env.REACT_APP_API_URL) || 'http://192.168.100.5:8001';
export const NGROK_API_URL = trimUrl(process.env.REACT_APP_API_NGROK_URL);
export const API_MODE = String(process.env.REACT_APP_API_MODE ?? '').trim().toLowerCase() === 'ngrok' ? 'ngrok' : 'original';

export const resolveBaseUrl = () => {
    if (API_MODE === 'ngrok') {
        if (NGROK_API_URL) return NGROK_API_URL;
        // eslint-disable-next-line no-console
        console.warn('REACT_APP_API_MODE=ngrok, mas REACT_APP_API_NGROK_URL está vazio. Usando a API original.');
    }
    return ORIGINAL_API_URL;
};

const isNgrokHost = (hostname) => /\.ngrok(-free)?\.(app|dev|io)$/i.test(String(hostname || ''));

const requestUrl = (input) => {
    try {
        const raw = typeof input === 'string' ? input : (input?.url ?? String(input));
        return new URL(raw, window.location.href);
    } catch (error) {
        return null;
    }
};

/**
 * O ngrok gratuito responde com uma página de aviso (HTML) a navegadores, o que
 * quebra as chamadas à API. Este cabeçalho pula o aviso; é adicionado só nas
 * requisições para domínios do ngrok.
 */
export const installNgrokFetchHeader = () => {
    if (typeof window === 'undefined' || !window.fetch || window.fetch.__ngrokHeader) return;
    const originalFetch = window.fetch.bind(window);

    const fetchWithHeader = (input, init) => {
        const url = requestUrl(input);
        if (!url || !isNgrokHost(url.hostname)) return originalFetch(input, init);

        const headers = new Headers(init?.headers ?? (input instanceof Request ? input.headers : undefined));
        headers.set('ngrok-skip-browser-warning', '1');
        return originalFetch(input, { ...init, headers });
    };
    fetchWithHeader.__ngrokHeader = true;
    window.fetch = fetchWithHeader;
};
