import React from 'react';
import estilos from '../Dashboard.module.css';

/**
 * Tooltip padrão dos gráficos (recharts `content`).
 * `formatLabel` formata o título (ex.: data); `formatValue` formata cada valor.
 */
const ChartTooltip = ({ active, payload, label, formatLabel = (value) => value, formatValue = (value) => value }) => {
    if (!active || !Array.isArray(payload) || payload.length === 0) return null;

    return (
        <div className={estilos.tooltip}>
            <div className={estilos.tooltipTitle}>{formatLabel(label, payload)}</div>
            {payload.map((item) => (
                <div className={estilos.tooltipRow} key={item.dataKey}>
                    <span className={estilos.legendItem}>
                        <span className={estilos.legendSwatch} style={{ background: item.color }} aria-hidden="true" />
                        {item.name}
                    </span>
                    <strong>{formatValue(item.value, item)}</strong>
                </div>
            ))}
        </div>
    );
};

export default ChartTooltip;
