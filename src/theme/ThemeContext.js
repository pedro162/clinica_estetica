import React from 'react';

/**
 * Tema da aplicação: 'light' (claro), 'dark' (escuro) ou 'auto' (segue o sistema operacional).
 *  - A preferência fica salva no navegador (localStorage).
 *  - O tema efetivo é aplicado em <html data-bs-theme="..."> — o Bootstrap 5.3 e os
 *    tokens --sb-* do theme.css reagem a esse atributo.
 *  - public/index.html aplica o tema salvo antes do React carregar (evita "piscar" claro).
 */
export const THEME_STORAGE_KEY = 'sb-theme';
export const THEME_OPTIONS = ['light', 'dark', 'auto'];

const META_COLORS = { light: '#8C4B6E', dark: '#151117' };
const DARK_QUERY = '(prefers-color-scheme: dark)';

const readPreference = () => {
    try {
        const saved = window.localStorage.getItem(THEME_STORAGE_KEY);
        return THEME_OPTIONS.includes(saved) ? saved : 'auto';
    } catch (e) {
        return 'auto';
    }
};

const systemPrefersDark = () => Boolean(window.matchMedia && window.matchMedia(DARK_QUERY).matches);

const resolve = (preference, systemDark) => (preference === 'auto' ? (systemDark ? 'dark' : 'light') : preference);

const applyToDocument = (theme, animate) => {
    const root = document.documentElement;

    if (animate) {
        root.classList.add('sb-theme-transition');
        window.setTimeout(() => root.classList.remove('sb-theme-transition'), 300);
    }

    root.setAttribute('data-bs-theme', theme);

    const meta = document.querySelector('meta[name="theme-color"]');
    if (meta) meta.setAttribute('content', META_COLORS[theme]);
};

const ThemeContext = React.createContext({
    preference: 'auto',
    theme: 'light',
    setPreference: () => null,
});

export const ThemeProvider = ({ children }) => {
    const [preference, setPreferenceState] = React.useState(readPreference);
    const [systemDark, setSystemDark] = React.useState(systemPrefersDark);
    const theme = resolve(preference, systemDark);
    const firstRender = React.useRef(true);

    // Acompanha a mudança de tema do sistema operacional (usado no modo automático).
    React.useEffect(() => {
        if (!window.matchMedia) return undefined;

        const media = window.matchMedia(DARK_QUERY);
        const onChange = (event) => setSystemDark(event.matches);

        if (media.addEventListener) media.addEventListener('change', onChange);
        else media.addListener(onChange);

        return () => {
            if (media.removeEventListener) media.removeEventListener('change', onChange);
            else media.removeListener(onChange);
        };
    }, []);

    React.useEffect(() => {
        applyToDocument(theme, !firstRender.current);
        firstRender.current = false;
    }, [theme]);

    const setPreference = React.useCallback((value) => {
        if (!THEME_OPTIONS.includes(value)) return;

        setPreferenceState(value);
        try {
            window.localStorage.setItem(THEME_STORAGE_KEY, value);
        } catch (e) {
            // navegação privada sem storage: o tema vale só para a sessão
        }
    }, []);

    const value = React.useMemo(() => ({ preference, theme, setPreference }), [preference, theme, setPreference]);

    return <ThemeContext.Provider value={value}>{children}</ThemeContext.Provider>;
};

/** { preference: 'light'|'dark'|'auto', theme: 'light'|'dark', setPreference } */
export const useTheme = () => React.useContext(ThemeContext);
