import { useTheme } from '../../theme/ThemeContext.js';

/**
 * Cores dos gráficos do painel, por tema.
 *
 * Paleta categórica (2 séries: recebido × pago), validada com o validador de paletas do
 * skill de dataviz contra as superfícies do tema (theme.css):
 *  - claro  (#FFFFFF): #A23B7A / #3A7BD5 — CVD ΔE 14,5 · visão normal ΔE 22,5 · contraste ≥ 3:1
 *  - escuro (#1F1922): #CF5FA2 / #6C9BF5 — CVD ΔE 12,6 · visão normal ΔE 20,9 · contraste ≥ 3:1
 * Gráficos de uma série usam a cor 1. Situações (status) usam os tokens --sb-success/warning/danger/info,
 * sempre acompanhados de rótulo. Textos usam as tintas de texto do tema, nunca a cor da série.
 */
const PALETTES = {
    light: {
        series1: '#A23B7A',
        series2: '#3A7BD5',
        text: '#3D3441',
        muted: '#7B7180',
        grid: '#EBE3E7',
        surface: '#FFFFFF',
        cursor: 'rgba(42, 33, 48, 0.06)',
    },
    dark: {
        series1: '#CF5FA2',
        series2: '#6C9BF5',
        text: '#D9D0D6',
        muted: '#A79DAD',
        grid: '#352C3A',
        surface: '#1F1922',
        cursor: 'rgba(243, 237, 241, 0.08)',
    },
};

export const getChartPalette = (theme) => PALETTES[theme === 'dark' ? 'dark' : 'light'];

export const useChartPalette = () => {
    const { theme } = useTheme();
    return getChartPalette(theme);
};
