import React from 'react';

/** Tom visual de cada situação conhecida do sistema. */
const TONES = {
    aberto: 'info',
    aguardando: 'warning',
    pago_parcial: 'warning',
    pendente: 'warning',
    remarcado: 'warning',
    pago: 'success',
    concluido: 'success',
    finalizado: 'success',
    yes: 'success',
    cancelado: 'danger',
    estornado: 'muted',
    devolvido: 'muted',
    no: 'muted',
};

/**
 * Selo colorido de situação.
 * <StatusBadge value={row.status} label={statusLabel(row.status)} />
 * `tone` força uma cor: success | warning | danger | info | primary | muted
 */
const StatusBadge = ({ value, label, tone }) => {
    if (value === null || value === undefined || value === '') return '-';
    const resolvedTone = tone || TONES[String(value).toLowerCase()] || 'primary';
    return <span className={`sb-badge sb-badge-${resolvedTone}`}>{label ?? value}</span>;
};

export default StatusBadge;
