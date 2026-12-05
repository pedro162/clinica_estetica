import React from 'react';
import { minutesToTime } from './dateUtils.js';
import { STATUS_TONE } from './constants.js';
import estilos from './Agenda.module.css';

export const toneClass = (status) => estilos[`tone_${STATUS_TONE[status] || 'primary'}`];

/** Evento compacto (visão mês). */
const EventChip = ({ event, onClick }) => (
    <button
        type="button"
        className={`${estilos.chip} ${toneClass(event.status)}`}
        onClick={(ev) => { ev.stopPropagation(); onClick(event); }}
        title={`${minutesToTime(event.start)} · ${event.title}${event.professional ? ` · ${event.professional}` : ''}`}
    >
        <span className={estilos.chipTime}>{minutesToTime(event.start)}</span>
        <span className={estilos.chipTitle}>{event.title}</span>
    </button>
);

export default EventChip;
