import React from 'react';
import { toISODate, isSameDay, today, minutesToTime, WEEKDAY_NAMES } from './dateUtils.js';
import { DAY_START_HOUR, DAY_END_HOUR, HOUR_HEIGHT, SLOT_MINUTES } from './constants.js';
import { toneClass } from './EventChip.js';
import estilos from './Agenda.module.css';

/**
 * Distribui eventos sobrepostos em colunas (lanes) lado a lado.
 * Retorna [{ event, lane, lanes }].
 */
const layoutDay = (events) => {
    const placed = [];
    let cluster = [];
    let clusterEnd = -1;

    const flush = () => {
        const lanes = Math.max(1, ...cluster.map((item) => item.lane + 1));
        cluster.forEach((item) => placed.push({ ...item, lanes }));
        cluster = [];
    };

    events.forEach((event) => {
        if (event.start >= clusterEnd && cluster.length) flush();
        const used = cluster.filter((item) => item.event.end > event.start).map((item) => item.lane);
        let lane = 0;
        while (used.includes(lane)) lane += 1;
        cluster.push({ event, lane });
        clusterEnd = Math.max(clusterEnd, event.end);
    });
    if (cluster.length) flush();

    return placed;
};

const useNowMinutes = () => {
    const [now, setNow] = React.useState(() => new Date());
    React.useEffect(() => {
        const timer = setInterval(() => setNow(new Date()), 60 * 1000);
        return () => clearInterval(timer);
    }, []);
    return now.getHours() * 60 + now.getMinutes();
};

/** Grade de horários para um ou mais dias (visões semana e dia). */
const TimeGridView = ({ days, eventsByDate, onSelectEvent, onCreate }) => {
    const nowMinutes = useNowMinutes();
    const scrollRef = React.useRef();
    const now = today();

    // Faixa de horas: padrão, expandida para caber todos os atendimentos visíveis
    const visible = days.flatMap((day) => eventsByDate[toISODate(day)] || []);
    const startHour = Math.min(DAY_START_HOUR, ...visible.map((event) => Math.floor(event.start / 60)));
    const endHour = Math.max(DAY_END_HOUR, ...visible.map((event) => Math.ceil(event.end / 60)));
    const hours = Array.from({ length: endHour - startHour }, (_, index) => startHour + index);
    const height = hours.length * HOUR_HEIGHT;
    const toTop = (minutes) => ((minutes - startHour * 60) / 60) * HOUR_HEIGHT;

    // Rola até perto do horário atual (ou do primeiro atendimento)
    React.useEffect(() => {
        if (!scrollRef.current) return;
        const target = visible.length ? Math.min(...visible.map((event) => event.start)) : nowMinutes;
        scrollRef.current.scrollTop = Math.max(0, toTop(target) - HOUR_HEIGHT);
        // eslint-disable-next-line react-hooks/exhaustive-deps
    }, [days.length, toISODate(days[0])]);

    const handleColumnClick = (day) => (ev) => {
        if (!onCreate) return;
        const rect = ev.currentTarget.getBoundingClientRect();
        const minutes = startHour * 60 + ((ev.clientY - rect.top) / HOUR_HEIGHT) * 60;
        const rounded = Math.floor(minutes / SLOT_MINUTES) * SLOT_MINUTES;
        onCreate(day, minutesToTime(Math.max(0, Math.min(rounded, 23 * 60 + 30))));
    };

    return (
        <div className={estilos.timeGrid}>
            <div className={estilos.timeHeader} style={{ gridTemplateColumns: `64px repeat(${days.length}, minmax(0, 1fr))` }}>
                <div />
                {days.map((day) => (
                    <div key={toISODate(day)} className={`${estilos.timeHeaderDay} ${isSameDay(day, now) ? estilos.isToday : ''}`}>
                        <span className={estilos.weekdayName}>{WEEKDAY_NAMES[day.getDay()]}</span>
                        <span className={estilos.weekdayNumber}>{day.getDate()}</span>
                    </div>
                ))}
            </div>

            <div className={estilos.timeScroll} ref={scrollRef}>
                <div className={estilos.timeBody} style={{ gridTemplateColumns: `64px repeat(${days.length}, minmax(0, 1fr))`, height }}>
                    <div className={estilos.hoursCol}>
                        {hours.map((hour) => (
                            <div key={hour} className={estilos.hourLabel} style={{ height: HOUR_HEIGHT }}>
                                {String(hour).padStart(2, '0')}:00
                            </div>
                        ))}
                    </div>

                    {days.map((day) => {
                        const iso = toISODate(day);
                        const isTodayCol = isSameDay(day, now);
                        return (
                            <div
                                key={iso}
                                className={`${estilos.dayCol} ${isTodayCol ? estilos.dayColToday : ''}`}
                                style={{ backgroundSize: `100% ${HOUR_HEIGHT}px` }}
                                onClick={handleColumnClick(day)}
                                title={onCreate ? 'Clique para agendar neste horário' : undefined}
                            >
                                {layoutDay(eventsByDate[iso] || []).map(({ event, lane, lanes }) => {
                                    const top = toTop(event.start);
                                    const eventHeight = Math.max(24, toTop(event.end) - top - 2);
                                    return (
                                        <button
                                            type="button"
                                            key={event.id}
                                            className={`${estilos.timeEvent} ${toneClass(event.status)}`}
                                            style={{ top, height: eventHeight, left: `calc(${(lane / lanes) * 100}% + 2px)`, width: `calc(${100 / lanes}% - 4px)` }}
                                            onClick={(ev) => { ev.stopPropagation(); onSelectEvent(event); }}
                                        >
                                            <span className={estilos.timeEventTime}>{minutesToTime(event.start)} – {minutesToTime(event.end)}</span>
                                            <span className={estilos.timeEventTitle}>{event.title}</span>
                                            {eventHeight > 48 && event.professional && <span className={estilos.timeEventMeta}>{event.professional}</span>}
                                        </button>
                                    );
                                })}

                                {isTodayCol && nowMinutes >= startHour * 60 && nowMinutes <= endHour * 60 && (
                                    <div className={estilos.nowLine} style={{ top: toTop(nowMinutes) }} />
                                )}
                            </div>
                        );
                    })}
                </div>
            </div>
        </div>
    );
};

export default TimeGridView;
