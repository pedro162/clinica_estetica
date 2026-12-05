import React from 'react';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faSearch } from '@fortawesome/free-solid-svg-icons';
import estilos from './Crud.module.css';

/**
 * Campo de busca rápida exibido apenas no mobile.
 */
const MobileSearch = ({ value, onChange, onSearch, placeholder = 'Pesquisar...' }) => (
    <div className={`mobile_card_report ${estilos.mobileSearch} mb-3`}>
        <input
            type="search"
            placeholder={placeholder}
            value={value ?? ''}
            onChange={({ target }) => onChange(target.value)}
            onKeyUp={(ev) => ev.key === 'Enter' && onSearch()}
        />
        <button type="button" aria-label="Pesquisar" onClick={onSearch}>
            <FontAwesomeIcon icon={faSearch} />
        </button>
    </div>
);

export default MobileSearch;
