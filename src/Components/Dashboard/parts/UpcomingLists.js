import React from 'react';
import { Link } from 'react-router-dom';
import ChartCard from './ChartCard.js';
import estilos from '../Dashboard.module.css';
import { formatMoney, fromYmd } from '../utils.js';

const DateBadge = ({ value }) => {
    if (!value) return <div className={estilos.listDate}><strong>-</strong></div>;
    const date = fromYmd(value);
    const month = date.toLocaleDateString('pt-BR', { month: 'short' }).replace('.', '');
    return (
        <div className={estilos.listDate} aria-label={date.toLocaleDateString('pt-BR')}>
            <strong>{String(date.getDate()).padStart(2, '0')}</strong>
            <span>{month}</span>
        </div>
    );
};

const TIPOS = { consulta: 'Consulta', retorno: 'Retorno', procedimento: 'Procedimento', avaliacao: 'Avaliação' };
const tipoLabel = (tipo) => TIPOS[tipo] ?? (tipo ? String(tipo).charAt(0).toUpperCase() + String(tipo).slice(1) : 'Agendamento');

/** Próximos agendamentos pendentes/remarcados a partir de hoje. */
export const UpcomingAppointments = ({ rows, loading }) => {
    const items = Array.isArray(rows) ? rows : [];

    return (
        <ChartCard
            title="Próximos agendamentos"
            subtitle="Pendentes e remarcados a partir de hoje"
            loading={loading}
            empty={items.length === 0}
            emptyMessage="Nenhum agendamento futuro."
            height={220}
        >
            <ul className={estilos.list}>
                {items.map((item) => (
                    <li className={estilos.listItem} key={item.id}>
                        <DateBadge value={item.dt_inicio} />
                        <div className={estilos.listMain}>
                            <strong>{item.cliente || 'Cliente não informado'}</strong>
                            <span>{tipoLabel(item.tipo)}{item.profissional ? ` · ${item.profissional}` : ''}</span>
                        </div>
                        <div className={estilos.listAside}>{String(item.hr_inicio ?? '').slice(0, 5)}</div>
                    </li>
                ))}
            </ul>
            <div className="mt-2 small"><Link to="/agenda/calendario">Abrir agenda</Link></div>
        </ChartCard>
    );
};

/** Próximas contas a pagar (vencidas primeiro, depois por vencimento). */
export const UpcomingPayables = ({ rows, loading, hoje }) => {
    const items = Array.isArray(rows) ? rows : [];

    return (
        <ChartCard
            title="Próximos vencimentos a pagar"
            subtitle="Contas em aberto por ordem de vencimento"
            loading={loading}
            empty={items.length === 0}
            emptyMessage="Nenhuma conta a pagar em aberto."
            height={220}
        >
            <ul className={estilos.list}>
                {items.map((item) => {
                    const vencida = hoje && String(item.dtVencimento).slice(0, 10) < hoje;
                    return (
                        <li className={estilos.listItem} key={item.id}>
                            <DateBadge value={item.dtVencimento} />
                            <div className={estilos.listMain}>
                                <strong>{item.descricao || item.fornecedor || `Conta nº ${item.id}`}</strong>
                                <span>
                                    {item.fornecedor ? `${item.fornecedor} · ` : ''}{item.categoria_label ?? item.categoria}
                                </span>
                            </div>
                            <div className={estilos.listAside}>
                                {formatMoney(item.valor)}
                                {vencida && <div><span className="sb-badge sb-badge-danger">Vencida</span></div>}
                            </div>
                        </li>
                    );
                })}
            </ul>
            <div className="mt-2 small"><Link to="/financeiro/contas_pagar">Ver contas a pagar</Link></div>
        </ChartCard>
    );
};
