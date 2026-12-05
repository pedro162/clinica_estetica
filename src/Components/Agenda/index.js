import React from 'react';
import { Link, useHistory } from 'react-router-dom';
import useErrorAlert from '../../Hooks/useErrorAlert.js';
import { UserContex } from '../../Context/UserContex.js';
import Breadcrumbs from '../Helper/Breadcrumbs.js';
import Load from '../Utils/Load/index.js';
import { useOptionsList } from '../Crud/index.js';
import { PROFISSIONAIS_ENDPOINTS } from '../Profissionais/Routes/index.js';
import CadastrarAtendimento from '../Consulta/Cadastrar/index.js';
import AtualizarAtendimento from '../Consulta/Atualizar/index.js';
import CancelarAtendimento from '../Consulta/Cancelar/index.js';
import useAgendaEvents from './useAgendaEvents.js';
import {
    today, addDays, addMonths, startOfWeek, toISODate, formatMonthYear, formatShort, formatDayLong,
} from './dateUtils.js';
import { LIST_DAYS } from './constants.js';
import Toolbar from './Toolbar.js';
import MonthView from './MonthView.js';
import TimeGridView from './TimeGridView.js';
import ListView from './ListView.js';
import EventModal from './EventModal.js';
import estilos from './Agenda.module.css';

/** Dias visíveis, rótulo e passo de navegação de cada visão. */
const periodOf = (view, cursor) => {
    switch (view) {
        case 'mes':
            return { label: formatMonthYear(cursor), step: (date, dir) => addMonths(date, dir) };
        case 'semana': {
            const first = startOfWeek(cursor);
            const days = Array.from({ length: 7 }, (_, index) => addDays(first, index));
            return {
                days,
                label: `${formatShort(days[0])} – ${formatShort(days[6])} de ${days[6].getFullYear()}`,
                step: (date, dir) => addDays(date, dir * 7),
            };
        }
        case 'lista':
            return {
                label: `${formatShort(cursor)} – ${formatShort(addDays(cursor, LIST_DAYS - 1))}`,
                step: (date, dir) => addDays(date, dir * LIST_DAYS),
            };
        default:
            return { days: [cursor], label: formatDayLong(cursor), step: (date, dir) => addDays(date, dir) };
    }
};

/**
 * Agenda da clínica: calendário de atendimentos (mês, semana, dia e lista).
 *
 *  - Clique num horário vazio (semana/dia) ou no "+" do dia (mês) para agendar.
 *  - Clique num atendimento para ver os detalhes, editar ou cancelar.
 *  - `defaultFilters` permite abrir a agenda de um cliente ou profissional:
 *      <Agenda defaultFilters={{ profissional_id }} />  /  <Agenda defaultFilters={{ pessoa_id }} />
 */
const Agenda = ({ defaultFilters, initialView }) => {
    const { dataUser, isMobile } = React.useContext(UserContex);
    const history = useHistory();
    const isExternal = dataUser?.type === 'external';
    const embedded = Boolean(defaultFilters);

    const [view, setView] = React.useState(initialView || (isMobile ? 'dia' : 'semana'));
    const [cursor, setCursor] = React.useState(today);
    const [filters, setFilters] = React.useState(() => ({ profissional_id: '', status: '', ...(defaultFilters || {}) }));
    const [search, setSearch] = React.useState('');
    const [action, setAction] = React.useState(null); // { type, event?, values? }

    const { events, loading, error, reload } = useAgendaEvents(filters);
    const professionals = useOptionsList(PROFISSIONAIS_ENDPOINTS.all);

    useErrorAlert(error);

    const period = periodOf(view, cursor);
    const close = () => setAction(null);

    // Agrupa por data (com a busca por texto aplicada)
    const eventsByDate = React.useMemo(() => {
        const term = search.trim().toLowerCase();
        return events.reduce((acc, event) => {
            if (term && !`${event.title} ${event.professional}`.toLowerCase().includes(term)) return acc;
            (acc[event.date] = acc[event.date] || []).push(event);
            return acc;
        }, {});
    }, [events, search]);

    const create = (date = cursor, time = '') => {
        if (isExternal) {
            history.push('/consulta/criar');
            return;
        }
        setAction({
            type: 'criar',
            values: {
                dt_inicio: toISODate(date),
                ...(time ? { hr_inicio: time } : {}),
                ...(filters.profissional_id ? { profissional_id: filters.profissional_id } : {}),
                ...(filters.pessoa_id ? { pessoa_id: filters.pessoa_id } : {}),
            },
        });
    };

    const openDay = (date) => {
        setCursor(date);
        setView('dia');
    };

    const afterSave = () => {
        close();
        reload();
    };

    const showProfessional = !isExternal && !defaultFilters?.profissional_id;

    return (
        <>
            {!embedded && (
                <div className="sb-page-header">
                    <div>
                        <Breadcrumbs items={[{ props: {}, label: <Link to="/home/painel">Início</Link> }, { props: { active: true }, label: 'Agenda' }]} />
                        <h1 className="sb-page-title">Agenda</h1>
                    </div>
                </div>
            )}

            <div className={estilos.card}>
                <Toolbar
                    label={period.label}
                    view={view}
                    onView={setView}
                    onPrev={() => setCursor((date) => period.step(date, -1))}
                    onNext={() => setCursor((date) => period.step(date, 1))}
                    onToday={() => setCursor(today())}
                    onCreate={() => create()}
                    onReload={reload}
                    loading={loading}
                    filters={filters}
                    onFilter={(name, value) => setFilters((prev) => ({ ...prev, [name]: value }))}
                    professionals={professionals.list}
                    search={search}
                    onSearch={setSearch}
                    showProfessional={showProfessional}
                />

                <div className={estilos.body}>
                    {loading && events.length === 0 ? (
                        <div className="py-5"><Load /></div>
                    ) : (
                        <>
                            {view === 'mes' && (
                                <MonthView
                                    cursor={cursor}
                                    eventsByDate={eventsByDate}
                                    onSelectDay={openDay}
                                    onSelectEvent={(event) => setAction({ type: 'ver', event })}
                                    onCreate={create}
                                    compact={isMobile}
                                />
                            )}
                            {(view === 'semana' || view === 'dia') && (
                                <TimeGridView
                                    days={period.days}
                                    eventsByDate={eventsByDate}
                                    onSelectEvent={(event) => setAction({ type: 'ver', event })}
                                    onCreate={create}
                                />
                            )}
                            {view === 'lista' && (
                                <ListView start={cursor} days={LIST_DAYS} eventsByDate={eventsByDate} onSelectEvent={(event) => setAction({ type: 'ver', event })} />
                            )}
                        </>
                    )}
                </div>
            </div>

            {action?.type === 'ver' && (
                <EventModal
                    event={action.event}
                    canEdit={!isExternal}
                    onClose={close}
                    onEdit={(event) => setAction({ type: 'editar', event })}
                    onCancel={(event) => setAction({ type: 'cancelar', event })}
                />
            )}
            {action?.type === 'criar' && <CadastrarAtendimento initialValues={action.values} onClose={close} onSaved={afterSave} />}
            {action?.type === 'editar' && <AtualizarAtendimento id={action.event.id} onClose={close} onSaved={afterSave} />}
            {action?.type === 'cancelar' && <CancelarAtendimento id={action.event.id} onClose={close} onSaved={afterSave} />}
        </>
    );
};

/** Rota /agenda/painel: agenda já aberta na visão de lista. */
export const AgendaLista = () => <Agenda initialView="lista" />;

export default Agenda;
