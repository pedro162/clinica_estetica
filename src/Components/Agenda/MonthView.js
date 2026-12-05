import React from 'react';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faPlus } from '@fortawesome/free-solid-svg-icons';
import { addDays, startOfMonth, startOfWeek, toISODate, isSameDay, today, WEEKDAY_NAMES } from './dateUtils.js';
import EventChip, { toneClass } from './EventChip.js';
import estilos from './Agenda.module.css';

const MAX_VISIBLE = 3;

/** Grade mensal (6 semanas). Clique no número abre o dia; no "+" cria um atendimento. */
const MonthView = ({ cursor, eventsByDate, onSelectDay, onSelectEvent, onCreate, compact }) => {
    const first = startOfWeek(startOfMonth(cursor));
    const days = Array.from({ length: 42 }, (_, index) => addDays(first, index));
    const now = today();

    return (
        <div className={estilos.month}>
            <div className={estilos.monthHeader}>
                {WEEKDAY_NAMES.map((name) => <div key={name}>{name}</div>)}
            </div>
            <div className={estilos.monthGrid}>
                {days.map((day) => {
                    const iso = toISODate(day);
                    const dayEvents = eventsByDate[iso] || [];
                    const outside = day.getMonth() !== cursor.getMonth();
                    const hidden = dayEvents.length - MAX_VISIBLE;

                    return (
                        <div
                            key={iso}
                            className={[estilos.monthCell, outside ? estilos.outside : '', isSameDay(day, now) ? estilos.isToday : ''].join(' ')}
                            onClick={() => onSelectDay(day)}
                            role="button"
                            tabIndex={0}
                            onKeyDown={(ev) => ev.key === 'Enter' && onSelectDay(day)}
                        >
                            <div className={estilos.monthCellHead}>
                                <span className={estilos.dayNumber}>{day.getDate()}</span>
                                {onCreate && (
                                    <button
                                        type="button"
                                        className={estilos.addButton}
                                        title="Novo atendimento neste dia"
                                        onClick={(ev) => { ev.stopPropagation(); onCreate(day); }}
                                    >
                                        <FontAwesomeIcon icon={faPlus} />
                                    </button>
                                )}
                            </div>

                            {compact ? (
                                <div className={estilos.dots}>
                                    {dayEvents.slice(0, 4).map((event) => <span key={event.id} className={`${estilos.dot} ${toneClass(event.status)}`} />)}
                                    {dayEvents.length > 4 && <span className={estilos.more}>+{dayEvents.length - 4}</span>}
                                </div>
                            ) : (
                                <div className={estilos.monthEvents}>
                                    {dayEvents.slice(0, MAX_VISIBLE).map((event) => (
                                        <EventChip key={event.id} event={event} onClick={onSelectEvent} />
                                    ))}
                                    {hidden > 0 && <span className={estilos.more}>+{hidden} mais</span>}
                                </div>
                            )}
                        </div>
                    );
                })}
            </div>
        </div>
    );
};

export default MonthView;
