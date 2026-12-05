import React from 'react';
import { Card as CardBootstrap, Button } from 'react-bootstrap';
import estilos from './Card.module.css';

/**
 * Card com cabeçalho (título + botões) e rodapé de ações.
 * botoesHeader / acoesBottomCard: [{ label, icon, props | propsAcoes, acao }]
 */
const Card = ({
    children,
    title,
    acoesBottomCard,
    propsContainerTitulo,
    propsCard,
    botoesHeader,
    propsHeader = {},
    noFooter,
    noBody,
    bodyClassName = '',
    className = '',
}) => {
    const headerButtons = Array.isArray(botoesHeader) ? botoesHeader.filter((item) => item && (item.label || item.icon)) : [];
    const footerButtons = Array.isArray(acoesBottomCard) ? acoesBottomCard.filter(Boolean) : [];
    const { className: cardClassName = '', ...cardProps } = propsCard || {};
    const { className: headerClassName = '', ...headerProps } = propsHeader;

    return (
        <CardBootstrap {...cardProps} className={`${estilos.card} ${cardClassName} ${className}`}>
            <CardBootstrap.Header className={`${estilos.header} ${headerClassName}`} {...headerProps}>
                <div className={estilos.title} {...(propsContainerTitulo || {})}>
                    <CardBootstrap.Title as="div">{title}</CardBootstrap.Title>
                </div>
                {headerButtons.length > 0 && (
                    <div className={estilos.headerActions}>
                        {headerButtons.map(({ acao, label, propsAcoes, props, icon }, index) => (
                            <Button key={`header-${index}`} onClick={acao} {...(propsAcoes || props || {})}>
                                {icon}{label ? <span>{label}</span> : null}
                            </Button>
                        ))}
                    </div>
                )}
            </CardBootstrap.Header>

            {!noBody && (
                <CardBootstrap.Body className={`${estilos.body} ${bodyClassName}`}>
                    {children}
                </CardBootstrap.Body>
            )}

            {!noFooter && footerButtons.length > 0 && (
                <CardBootstrap.Footer className={estilos.footer}>
                    {footerButtons.map((item, index) => (
                        <Button key={index} {...(item.props || {})}>
                            {item.icon}{item.label ? <span>{item.label}</span> : null}
                        </Button>
                    ))}
                </CardBootstrap.Footer>
            )}
        </CardBootstrap>
    );
};

export default Card;
