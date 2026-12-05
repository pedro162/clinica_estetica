import React from 'react';
import { Button, ButtonGroup, Form } from 'react-bootstrap';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faChevronLeft, faChevronRight, faPlus, faSearch, faSyncAlt } from '@fortawesome/free-solid-svg-icons';
import { STATUS_ATENDIMENTO } from '../Consulta/constants.js';
import { VIEWS } from './constants.js';
import { toneClass } from './EventChip.js';
import estilos from './Agenda.module.css';

/** Navegação de período, troca de visão e filtros da agenda. */
const Toolbar = ({
    label, view, onView, onPrev, onNext, onToday, onCreate, onReload, loading,
    filters, onFilter, professionals, search, onSearch, showProfessional,
}) => (
    <div className={estilos.toolbar}>
        <div className={estilos.toolbarRow}>
            <div className={estilos.nav}>
                <Button variant="outline-secondary" size="sm" onClick={onToday}>Hoje</Button>
                <ButtonGroup size="sm">
                    <Button variant="outline-secondary" onClick={onPrev} aria-label="Período anterior"><FontAwesomeIcon icon={faChevronLeft} /></Button>
                    <Button variant="outline-secondary" onClick={onNext} aria-label="Próximo período"><FontAwesomeIcon icon={faChevronRight} /></Button>
                </ButtonGroup>
                <h2 className={estilos.periodLabel}>{label}</h2>
                <Button variant="link" size="sm" className={estilos.reload} onClick={onReload} disabled={loading} title="Atualizar">
                    <FontAwesomeIcon icon={faSyncAlt} spin={loading} />
                </Button>
            </div>

            <div className={estilos.actions}>
                <div className={estilos.segmented} role="tablist">
                    {VIEWS.map((item) => (
                        <button
                            type="button"
                            key={item.value}
                            role="tab"
                            aria-selected={view === item.value}
                            className={view === item.value ? estilos.segmentActive : ''}
                            onClick={() => onView(item.value)}
                        >
                            {item.label}
                        </button>
                    ))}
                </div>
                {onCreate && (
                    <Button variant="primary" size="sm" className="px-3" onClick={onCreate}>
                        <FontAwesomeIcon icon={faPlus} /> Agendar
                    </Button>
                )}
            </div>
        </div>

        <div className={estilos.filtersRow}>
            <div className={estilos.searchBox}>
                <FontAwesomeIcon icon={faSearch} />
                <input type="search" placeholder="Buscar cliente ou profissional..." value={search} onChange={(ev) => onSearch(ev.target.value)} />
            </div>
            {showProfessional && (
                <Form.Select size="sm" className={estilos.filterSelect} value={filters.profissional_id || ''} onChange={(ev) => onFilter('profissional_id', ev.target.value)}>
                    <option value="">Todos os profissionais</option>
                    {professionals.map((item) => <option key={item.id} value={item.id}>{item.name_pessoa || item.name || `Profissional ${item.id}`}</option>)}
                </Form.Select>
            )}
            <Form.Select size="sm" className={estilos.filterSelect} value={filters.status || ''} onChange={(ev) => onFilter('status', ev.target.value)}>
                <option value="">Todas as situações</option>
                {STATUS_ATENDIMENTO.map((item) => <option key={item.value} value={item.value}>{item.label}</option>)}
            </Form.Select>
            <div className={estilos.legend}>
                {STATUS_ATENDIMENTO.map((item) => (
                    <span key={item.value} className={estilos.legendItem}>
                        <span className={`${estilos.dot} ${toneClass(item.value)}`} />
                        {item.label}
                    </span>
                ))}
            </div>
        </div>
    </div>
);

export default Toolbar;
