import React from 'react';
import ChartCard from './ChartCard.js';
import estilos from '../Dashboard.module.css';
import { formatInteger, formatPercent, share, toNumber } from '../utils.js';

/** Situações usam as cores de status do tema, sempre com rótulo e quantidade. */
const STATUS = [
    { key: 'finalizados', label: 'Finalizados', color: 'var(--sb-success)' },
    { key: 'pendentes', label: 'Pendentes', color: 'var(--sb-warning)' },
    { key: 'remarcados', label: 'Remarcados', color: 'var(--sb-info)' },
    { key: 'cancelados', label: 'Cancelados', color: 'var(--sb-danger)' },
];

/** Distribuição dos agendamentos do período por situação + taxas de conclusão e cancelamento. */
const AppointmentStatus = ({ data, loading }) => {
    const total = toNumber(data?.total);
    const items = STATUS.map((status) => ({ ...status, value: toNumber(data?.[status.key]) }));

    return (
        <ChartCard
            title="Situação dos agendamentos"
            subtitle={`${formatInteger(total)} agendamento(s) no período`}
            loading={loading}
            empty={total === 0}
            emptyMessage="Nenhum agendamento no período."
            height={200}
        >
            <div
                className={estilos.meter}
                role="img"
                aria-label={items.map((item) => `${item.label}: ${item.value}`).join(', ')}
            >
                {items.filter((item) => item.value > 0).map((item) => (
                    <div
                        key={item.key}
                        className={estilos.meterSegment}
                        style={{ width: `${share(item.value, total)}%`, background: item.color }}
                        title={`${item.label}: ${formatInteger(item.value)} (${formatPercent(share(item.value, total))})`}
                    />
                ))}
            </div>

            <div className={estilos.statusList}>
                {items.map((item) => (
                    <div className={estilos.statusItem} key={item.key}>
                        <span className={estilos.statusDot} style={{ background: item.color }} aria-hidden="true" />
                        {item.label}
                        <strong>{formatInteger(item.value)}</strong>
                    </div>
                ))}
            </div>

            <div className={estilos.rates}>
                <div className={estilos.rate}>
                    <span>Taxa de conclusão</span>
                    <strong>{formatPercent(data?.taxa_conclusao)}</strong>
                </div>
                <div className={estilos.rate}>
                    <span>Taxa de cancelamento</span>
                    <strong>{formatPercent(data?.taxa_cancelamento)}</strong>
                </div>
            </div>
        </ChartCard>
    );
};

export default AppointmentStatus;
