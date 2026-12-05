import React from 'react';
import { BRAND } from '../../theme/brand.js';
import estilos from './Header.module.css';

/**
 * Logotipo da aplicação: monograma + nome.
 *  - variant "light": para fundos escuros/coloridos
 *  - size "lg": versão grande (tela de login)
 */
const Brand = ({ variant = 'default', size = 'md', showTagline = false }) => (
    <span className={[estilos.brand, size === 'lg' ? estilos.brandLg : '', variant === 'light' ? estilos.brandLight : ''].join(' ')}>
        <span className={estilos.brandMark} aria-hidden="true">{BRAND.initials}</span>
        <span className={estilos.brandText}>
            <span className={estilos.brandName}>{BRAND.name}</span>
            {showTagline && <span className={estilos.brandTagline}>{BRAND.tagline}</span>}
        </span>
    </span>
);

export default Brand;
