import React from 'react';
import { Col, Row } from 'react-bootstrap';
import { UserContex } from '../../Context/UserContex.js';
import { MenuBotoes, Widgets } from '../../View/index.js';
import Dashboard from '../Dashboard/index.js';

/**
 * Página inicial.
 *  - Usuário interno: painel de indicadores (no celular, abaixo dos atalhos).
 *  - Usuário externo: atalhos no celular e widgets no desktop (a API de indicadores é restrita a internos).
 */
const Painel = () => {
    const { dataUser, isMobile } = React.useContext(UserContex);
    const interno = dataUser?.type !== 'external';

    return (
        <Row>
            <Col xs="12">
                {isMobile && <MenuBotoes />}
                {interno && <div className={isMobile ? 'mt-4' : undefined}><Dashboard showGreeting={!isMobile} /></div>}
                {!interno && !isMobile && <Widgets />}
            </Col>
        </Row>
    );
};

export default Painel;
