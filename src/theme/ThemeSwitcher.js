import React from 'react';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faSun, faMoon, faAdjust } from '@fortawesome/free-solid-svg-icons';
import { useTheme } from './ThemeContext.js';
import estilos from './ThemeSwitcher.module.css';

const OPTIONS = [
    { value: 'light', label: 'Claro', icon: faSun },
    { value: 'dark', label: 'Escuro', icon: faMoon },
    { value: 'auto', label: 'Automático', icon: faAdjust },
];

/**
 * Seletor de tema (Claro / Escuro / Automático).
 *  - compact: só ícones (ex.: tela de login)
 */
const ThemeSwitcher = ({ compact = false, className = '' }) => {
    const { preference, setPreference } = useTheme();

    return (
        <div
            role="radiogroup"
            aria-label="Tema da interface"
            className={[estilos.switcher, compact ? estilos.compact : '', className].join(' ')}
            onClick={(event) => event.stopPropagation()}
        >
            {OPTIONS.map((option) => {
                const active = preference === option.value;

                return (
                    <button
                        key={option.value}
                        type="button"
                        role="radio"
                        aria-checked={active}
                        title={option.label}
                        className={[estilos.option, active ? estilos.active : ''].join(' ')}
                        onClick={() => setPreference(option.value)}
                    >
                        <FontAwesomeIcon icon={option.icon} fixedWidth />
                        {!compact && <span>{option.label}</span>}
                        {compact && <span className="visually-hidden">{option.label}</span>}
                    </button>
                );
            })}
        </div>
    );
};

export default ThemeSwitcher;
