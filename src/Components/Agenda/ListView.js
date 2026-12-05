import React from 'react';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faUserMd, faChevronRight } from '@fortawesome/free-solid-svg-icons';
import { StatusBadge } from '../Crud/index.js';
import { statusAtendimentoLabel, tipoAtendimentoLabel } from '../Consulta/constants.js';
import { addDays, toISODate, parseISODate, formatDayLong, isSameDay, today, minutesToTime } from './dateUtils.js';
import { toneClass } from './EventChip.js';
import estilos from './Agenda.module.css';

/** Lista de atendimentos agrupados por dia, a partir de `start`, por `days` dias. */
const ListView = ({ start, days, eventsByDate, onSelectEvent }) => {
    const dates = Array.from({ length: days }, (_, index) => toISODate(addDays(start, index))).filter((iso) => eventsByDate[iso]?.length);
    const now = today();

    if (dates.length === 0) {
        return (
            <div className="sb-empty">
                <span className="sb-empty-title">Nenhum atendimento no período</span>
                <span>Use as setas para ver outros dias ou altere os filtros.</span>
            </div>
        );
    }

    return (
        <div className={estilos.list}>
            {dates.map((iso) => {
                const date = parseISODate(iso);
                return (
                    <section key={iso} className={estilos.listDay}>
                        <h3 className={`${estilos.listDayTitle} ${isSameDay(date, now) ? estilos.listToday : ''}`}>
                            {isSameDay(date, now) ? 'Hoje · ' : ''}{formatDayLong(date)}
                            <span className={estilos.listCount}>{eventsByDate[iso].length}</span>
                        </h3>
                        {eventsByDate[iso].map((event) => (
                            <button type="button" key={event.id} className={estilos.listItem} onClick={() => onSelectEvent(event)}>
                                <span className={`${estilos.listBar} ${toneClass(event.status)}`} />
                                <span className={estilos.listTime}>
                                    <strong>{minutesToTime(event.start)}</strong>
                                    <small>{minutesToTime(event.end)}</small>
                                </span>
                                <span className={estilos.listMain}>
                                    <span className={estilos.listTitle}>{event.title}</span>
                                    <span className={estilos.listMeta}>
                                        {tipoAtendimentoLabel(event.tipo)}
                                        {event.professional && <> · <FontAwesomeIcon icon={faUserMd} /> {event.professional}</>}
                                    </span>
                                </span>
                                <StatusBadge value={event.status} label={statusAtendimentoLabel(event.status)} />
                                <FontAwesomeIcon icon={faChevronRight} className={estilos.listChevron} />
                            </button>
                        ))}
                    </section>
                );
            })}
        </div>
    );
};

export default ListView;
