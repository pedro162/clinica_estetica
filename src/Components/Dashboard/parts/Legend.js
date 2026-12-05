import React from 'react';
import estilos from '../Dashboard.module.css';

/** Legenda em HTML acima do gráfico: [{ label, color, value? }]. */
const Legend = ({ items }) => (
    <div className={estilos.legend}>
        {items.map((item) => (
            <span className={estilos.legendItem} key={item.label}>
                <span className={estilos.legendSwatch} style={{ background: item.color }} aria-hidden="true" />
                {item.label}
                {item.value !== undefined && <strong>{item.value}</strong>}
            </span>
        ))}
    </div>
);

export default Legend;
