import React from 'react';
import { Link } from 'react-router-dom';
import ChartCard from './ChartCard.js';
import estilos from '../Dashboard.module.css';
import { formatMoney, formatInteger, formatPercent, share, toNumber } from '../utils.js';

/**
 * Posição atual (independe do período) de contas a receber ou a pagar:
 * total em aberto e a distribuição por urgência (vencido, hoje, 7 e 30 dias).
 */
const PositionCard = ({ title, data, loading, link, linkLabel, overdueLabel }) => {
    const total = toNumber(data?.valor);
    const rows = [
        { label: 'Vencido', value: data?.vencido_valor, extra: `${formatInteger(data?.vencido_quantidade)} título(s)`, color: 'var(--sb-danger)' },
        { label: 'Vence hoje', value: data?.vence_hoje, color: 'var(--sb-warning)' },
        { label: 'Próximos 7 dias', value: data?.a_vencer_7_dias, color: 'var(--sb-info)' },
        { label: 'Próximos 30 dias', value: data?.a_vencer_30_dias, color: 'var(--sb-info)' },
    ];

    return (
        <ChartCard title={title} subtitle="Posição atual dos títulos em aberto" loading={loading} height={220}>
            <div className={estilos.position}>
                <div className={estilos.positionTotal}>
                    <strong>{formatMoney(total)}</strong>
                    <span>{formatInteger(data?.quantidade)} título(s) em aberto</span>
                </div>

                {rows.map((row) => (
                    <div className={estilos.positionRow} key={row.label}>
                        <span>{row.label}{row.extra ? <small className="text-muted"> · {row.extra}</small> : null}</span>
                        <strong>{formatMoney(row.value)}</strong>
                        <div className={estilos.positionBar} aria-hidden="true">
                            <div className={estilos.positionBarFill} style={{ width: `${Math.min(100, share(row.value, total))}%`, background: row.color }} />
                        </div>
                    </div>
                ))}

                <div className={estilos.positionFooter}>
                    <span>{overdueLabel}: <strong>{formatPercent(data?.inadimplencia)}</strong></span>
                    {link && <Link to={link}>{linkLabel}</Link>}
                </div>
            </div>
        </ChartCard>
    );
};

export default PositionCard;
