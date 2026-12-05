import React from 'react';
import { Col, Row } from 'react-bootstrap';
import { UserContex } from '../../Context/UserContex.js';
import FaturamentoPorMes from './Faturamento/FaturamentoPorMes.js';
import FaturamentoPorFilial from './Faturamento/FaturamentoPorFilial.js';
import FaturamentoPorProfissional from './Faturamento/FaturamentoPorProfissional.js';
import ConsultaTipos from './Consulta/ConsultaTipos.js';

/** Painel inicial (desktop): indicadores da clínica. */
const Widgets = () => {
    const { dataUser } = React.useContext(UserContex);
    const firstName = String(dataUser?.name || '').trim().split(/\s+/)[0];
    const hoje = new Date().toLocaleDateString('pt-BR', { weekday: 'long', day: 'numeric', month: 'long', year: 'numeric' });

    return (
        <>
            <div className="sb-page-header">
                <div>
                    <span className="text-muted small text-capitalize">{hoje}</span>
                    <h1 className="sb-page-title">Olá{firstName ? `, ${firstName}` : ''}</h1>
                    <p className="text-muted mt-1 mb-0">Acompanhe o desempenho da clínica.</p>
                </div>
            </div>
            <Row className="g-4">
                <Col xs="12">
                    <FaturamentoPorMes />
                </Col>
                <Col xs="12" lg="4">
                    <FaturamentoPorFilial />
                </Col>
                <Col xs="12" lg="4">
                    <FaturamentoPorProfissional />
                </Col>
                <Col xs="12" lg="4">
                    <ConsultaTipos />
                </Col>
            </Row>
        </>
    );
};

export default Widgets;