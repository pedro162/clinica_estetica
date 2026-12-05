import React from 'react';
import { BRAND } from '../../theme/brand.js';

/**
 * Blocos dos documentos imprimíveis. São renderizados como HTML estático
 * (renderDocumentHtml), então usam apenas as classes de DOCUMENT_CSS.
 */

const isEmpty = (value) => value === null || value === undefined || String(value).trim() === '';

export const nowPtBr = () => new Date().toLocaleString('pt-BR', { dateStyle: 'short', timeStyle: 'short' });

export const todayLongPtBr = () => new Date().toLocaleDateString('pt-BR', { day: 'numeric', month: 'long', year: 'numeric' });

/** Campo rótulo/valor. Valores vazios aparecem como linha para preenchimento manual. */
export const DocField = ({ label, value, full = false }) => (
    <div className={`doc-field${full ? ' full' : ''}`}>
        <div className="doc-label">{label}</div>
        <div className={`doc-value${isEmpty(value) ? ' empty' : ''}`}>{isEmpty(value) ? ' ' : value}</div>
    </div>
);

/** Grade de campos: fields = [{ label, value, full? }] */
export const DocGrid = ({ fields = [], columns = 3 }) => (
    <div className={`doc-grid${columns === 2 ? ' cols-2' : ''}`}>
        {fields.filter(Boolean).map((field, index) => <DocField key={index} {...field} />)}
    </div>
);

export const DocSection = ({ title, children }) => (
    <section className="doc-section">
        {title && <div className="doc-section-title">{title}</div>}
        {children}
    </section>
);

export const DocSignatures = ({ names = [] }) => (
    <div className="doc-signatures">
        {names.map((name, index) => (
            <div key={index} className="doc-signature">
                <div className="doc-signature-line" />
                {name}
            </div>
        ))}
    </div>
);

/**
 * Página do documento: cabeçalho com a marca e a empresa (filial), título, conteúdo e rodapé.
 * company: { name, document, address, phone }
 */
const DocumentoLayout = ({ title, number, badge, company, confidential = false, children }) => (
    <div className="doc">
        <header className="doc-header">
            <div className="doc-brand">
                <div className="doc-logo">{BRAND.initials}</div>
                <div>
                    <div className="doc-brand-name">{BRAND.name}</div>
                    <div className="doc-brand-tagline">{BRAND.tagline}</div>
                </div>
            </div>
            {company && (company.name || company.document || company.address || company.phone) && (
                <div className="doc-company">
                    {company.name && <strong>{company.name}</strong>}
                    {company.document && <div>CNPJ/CPF: {company.document}</div>}
                    {company.address && <div>{company.address}</div>}
                    {company.phone && <div>{company.phone}</div>}
                </div>
            )}
        </header>

        <div className="doc-title-row">
            <h1 className="doc-title">
                {title}
                {badge && <span className="doc-badge">{badge}</span>}
            </h1>
            {number && <span className="doc-number">Nº {number}</span>}
        </div>

        {children}

        <footer className="doc-footer">
            <span>
                {confidential && <span className="doc-confidential">DOCUMENTO SIGILOSO · </span>}
                {BRAND.name}
            </span>
            <span>Emitido em {nowPtBr()}</span>
        </footer>
    </div>
);

export default DocumentoLayout;
