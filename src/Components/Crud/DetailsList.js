import React from 'react';
import { Col, Row } from 'react-bootstrap';
import estilos from './Crud.module.css';

/**
 * Exibe os dados de um registro em grade responsiva (desktop e mobile).
 *
 * <DetailsList
 *     title={record.name}
 *     items={[
 *         { label: 'Código', value: record.id },
 *         { label: 'Tipo', value: record.tipo },
 *         { label: 'Observação', value: record.obs, full: true },
 *     ]}
 * />
 */
const DetailsList = ({ title, items = [] }) => (
    <div className={estilos.detailsCard}>
        {title && <h5 className={estilos.detailsTitle}>{title}</h5>}
        <Row>
            {items.map(({ label, value, full }, index) => (
                <Col key={index} xs={12} md={full ? 12 : 6} className="mb-3">
                    <div className={estilos.detailsLabel}>{label}</div>
                    <div className={estilos.detailsValue}>
                        {value === null || value === undefined || value === '' ? '-' : value}
                    </div>
                </Col>
            ))}
        </Row>
    </div>
);

export default DetailsList;
