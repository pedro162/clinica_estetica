import React from 'react';
import { Link } from 'react-router-dom';
import { Col, Form, Row, Button } from 'react-bootstrap';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import {
    faArrowDown, faArrowUp, faBalanceScale, faCalendarCheck, faCashRegister, faExclamationTriangle,
    faNotesMedical, faSyncAlt, faClock, faCheckCircle,
} from '@fortawesome/free-solid-svg-icons';
import { UserContex } from '../../Context/UserContex.js';
import useErrorAlert from '../../Hooks/useErrorAlert.js';
import { useOptionsList } from '../Crud/index.js';
import { FILIAL_ENDPOINTS } from '../Filial/Routes/index.js';
import { toOptions } from '../../functions/apiData.js';
import estilos from './Dashboard.module.css';
import useDashboard from './useDashboard.js';
import {
    PERIOD_PRESETS, presetToRange, validateRange, formatMoney, formatInteger, formatDate, toNumber, daysBetween,
} from './utils.js';
import KpiCard from './parts/KpiCard.js';
import AppointmentsChart from './parts/AppointmentsChart.js';
import AppointmentStatus from './parts/AppointmentStatus.js';
import CashFlowChart from './parts/CashFlowChart.js';
import RankingChart from './parts/RankingChart.js';
import PositionCard from './parts/PositionCard.js';
import ProfessionalsTable from './parts/ProfessionalsTable.js';
import { UpcomingAppointments, UpcomingPayables } from './parts/UpcomingLists.js';

const SectionTitle = ({ title, hint }) => (
    <div className={estilos.sectionTitle}>
        <h2>{title}</h2>
        {hint && <span>{hint}</span>}
    </div>
);

/** Alertas do que precisa de ação hoje (vencidos e vencendo). */
const Alerts = ({ data }) => {
    if (!data) return null;
    const pagar = data.contas_pagar ?? {};
    const receber = data.contas_receber ?? {};
    const alerts = [];

    if (toNumber(pagar.vencido_valor) > 0) {
        alerts.push({
            tone: estilos.alertDanger,
            icon: faExclamationTriangle,
            text: `${formatInteger(pagar.vencido_quantidade)} conta(s) a pagar vencida(s): ${formatMoney(pagar.vencido_valor)}`,
            to: '/financeiro/contas_pagar',
        });
    }
    if (toNumber(pagar.vence_hoje) > 0) {
        alerts.push({ tone: estilos.alertWarning, icon: faClock, text: `A pagar hoje: ${formatMoney(pagar.vence_hoje)}`, to: '/financeiro/contas_pagar' });
    }
    if (toNumber(receber.vencido_valor) > 0) {
        alerts.push({
            tone: estilos.alertDanger,
            icon: faExclamationTriangle,
            text: `${formatInteger(receber.vencido_quantidade)} conta(s) a receber vencida(s): ${formatMoney(receber.vencido_valor)}`,
            to: '/financeiro/contas_receber',
        });
    }
    if (toNumber(receber.vence_hoje) > 0) {
        alerts.push({ tone: estilos.alertWarning, icon: faClock, text: `A receber hoje: ${formatMoney(receber.vence_hoje)}`, to: '/financeiro/contas_receber' });
    }

    if (alerts.length === 0) {
        return (
            <div className={estilos.alerts}>
                <span className={`${estilos.alert} ${estilos.alertSuccess}`}>
                    <FontAwesomeIcon icon={faCheckCircle} /> Nenhuma conta vencida ou vencendo hoje.
                </span>
            </div>
        );
    }

    return (
        <div className={estilos.alerts} role="status">
            {alerts.map((alert) => (
                <Link key={alert.text} to={alert.to} className={`${estilos.alert} ${alert.tone}`}>
                    <FontAwesomeIcon icon={alert.icon} /> {alert.text}
                </Link>
            ))}
        </div>
    );
};

/**
 * Painel de indicadores da clínica (agenda, atendimentos, recebimentos, contas a receber/pagar e caixa).
 * Dados: GET|POST /api/dashboard/indicadores (DashboardController).
 * `showGreeting={false}` oculta a saudação (no celular os atalhos já a exibem).
 */
const Dashboard = ({ showGreeting = true }) => {
    const { dataUser } = React.useContext(UserContex);
    const [preset, setPreset] = React.useState('mes');
    const [custom, setCustom] = React.useState(() => presetToRange('mes'));
    const [filialId, setFilialId] = React.useState('');
    const filiais = useOptionsList(FILIAL_ENDPOINTS.all);
    // Lê o valor antes do updater: o React restaura o input controlado antes de o updater rodar.
    const changeCustom = (field, value) => setCustom((prev) => ({ ...prev, [field]: value }));

    const range = preset === 'personalizado' ? custom : presetToRange(preset);
    const rangeError = preset === 'personalizado' ? validateRange(custom) : null;
    const [filters, setFilters] = React.useState({ ...presetToRange('mes'), filial_id: '' });

    // Só consulta a API com período válido.
    React.useEffect(() => {
        if (rangeError) return;
        setFilters({ dt_inicio: range.dt_inicio, dt_fim: range.dt_fim, filial_id: filialId });
        // eslint-disable-next-line react-hooks/exhaustive-deps
    }, [range.dt_inicio, range.dt_fim, filialId, rangeError]);

    const { data, loading, error, reload, lastUpdate } = useDashboard(filters);
    useErrorAlert(error);

    const firstName = String(dataUser?.name || '').trim().split(/\s+/)[0];
    const hoje = new Date().toLocaleDateString('pt-BR', { weekday: 'long', day: 'numeric', month: 'long', year: 'numeric' });
    const busy = loading && !data;

    const ag = data?.agendamentos ?? {};
    const at = data?.atendimentos ?? {};
    const rec = data?.recebimentos ?? {};
    const pagar = data?.contas_pagar ?? {};
    const fluxo = data?.fluxo_caixa ?? {};
    const periodo = data?.periodo;
    const periodoLabel = periodo ? `${formatDate(periodo.inicio)} a ${formatDate(periodo.fim)}` : '';
    const anteriorLabel = periodo ? `Comparação: ${formatDate(periodo.anterior_inicio)} a ${formatDate(periodo.anterior_fim)}` : '';

    return (
        <div>
            {showGreeting && (
                <div className="sb-page-header">
                    <div>
                        <span className="text-muted small text-capitalize">{hoje}</span>
                        <h1 className="sb-page-title">Olá{firstName ? `, ${firstName}` : ''}</h1>
                        <p className="text-muted mt-1 mb-0">Acompanhe os indicadores da clínica.</p>
                    </div>
                </div>
            )}

            <form className={estilos.toolbar} onSubmit={(ev) => ev.preventDefault()} aria-label="Filtros do painel">
                <div className={estilos.toolbarField}>
                    <label htmlFor="dash-periodo">Período</label>
                    <Form.Select id="dash-periodo" size="sm" value={preset} onChange={(ev) => setPreset(ev.target.value)}>
                        {PERIOD_PRESETS.map((item) => <option key={item.value} value={item.value}>{item.label}</option>)}
                    </Form.Select>
                </div>

                {preset === 'personalizado' && (
                    <>
                        <div className={estilos.toolbarField}>
                            <label htmlFor="dash-inicio">De</label>
                            <Form.Control
                                id="dash-inicio"
                                type="date"
                                size="sm"
                                value={custom.dt_inicio}
                                onChange={(ev) => changeCustom('dt_inicio', ev.target.value)}
                                isInvalid={Boolean(rangeError)}
                            />
                        </div>
                        <div className={estilos.toolbarField}>
                            <label htmlFor="dash-fim">Até</label>
                            <Form.Control
                                id="dash-fim"
                                type="date"
                                size="sm"
                                value={custom.dt_fim}
                                onChange={(ev) => changeCustom('dt_fim', ev.target.value)}
                                isInvalid={Boolean(rangeError)}
                            />
                        </div>
                    </>
                )}

                <div className={estilos.toolbarField}>
                    <label htmlFor="dash-filial">Filial</label>
                    <Form.Select id="dash-filial" size="sm" value={filialId} onChange={(ev) => setFilialId(ev.target.value)} disabled={filiais.loading}>
                        {toOptions(filiais.list, { placeholder: 'Todas as filiais', getLabel: (item) => item.name_filial ?? item.name }).map((option) => (
                            <option key={option.value ?? 'all'} value={option.value ?? ''}>{option.label}</option>
                        ))}
                    </Form.Select>
                </div>

                <div className={estilos.toolbarMeta}>
                    {lastUpdate && <span aria-live="polite">Atualizado às {lastUpdate.toLocaleTimeString('pt-BR', { hour: '2-digit', minute: '2-digit' })}</span>}
                    <Button size="sm" variant="outline-secondary" onClick={reload} disabled={loading || Boolean(rangeError)}>
                        <FontAwesomeIcon icon={faSyncAlt} spin={loading} /> Atualizar
                    </Button>
                </div>

                {rangeError && <div className={estilos.rangeError} role="alert">{rangeError}</div>}
            </form>

            <Alerts data={data} />

            <SectionTitle title="Visão geral" hint={periodoLabel && `${periodoLabel} · ${daysBetween(periodo.inicio, periodo.fim)} dia(s) · ${anteriorLabel}`} />
            <Row className="g-3">
                <Col xs={12} sm={6} lg={4}>
                    <KpiCard
                        label="Recebido"
                        icon={faArrowDown}
                        loading={busy}
                        value={formatMoney(rec.valor)}
                        current={rec.valor}
                        previous={rec.valor_periodo_anterior}
                        footer={`${formatInteger(rec.quantidade)} recebimento(s) · ticket ${formatMoney(rec.ticket_medio)}`}
                    />
                </Col>
                <Col xs={12} sm={6} lg={4}>
                    <KpiCard
                        label="Pago"
                        icon={faArrowUp}
                        loading={busy}
                        value={formatMoney(pagar.pago_periodo)}
                        current={pagar.pago_periodo}
                        previous={pagar.pago_periodo_anterior}
                        inverse
                        footer={`${formatInteger(pagar.pagamentos_periodo)} pagamento(s)`}
                    />
                </Col>
                <Col xs={12} sm={6} lg={4}>
                    <KpiCard
                        label="Resultado"
                        icon={faBalanceScale}
                        loading={busy}
                        value={formatMoney(fluxo.resultado_periodo)}
                        footer={toNumber(fluxo.resultado_periodo) >= 0 ? 'Recebido maior que o pago' : 'Pago maior que o recebido'}
                    />
                </Col>
                <Col xs={12} sm={6} lg={4}>
                    <KpiCard
                        label="Saldo em caixas"
                        icon={faCashRegister}
                        loading={busy}
                        value={formatMoney(fluxo.saldo_caixas)}
                        footer="Saldo atual somado dos caixas"
                    />
                </Col>
                <Col xs={12} sm={6} lg={4}>
                    <KpiCard
                        label="Agendamentos"
                        icon={faCalendarCheck}
                        loading={busy}
                        value={formatInteger(ag.total)}
                        current={ag.total}
                        previous={ag.total_periodo_anterior}
                        footer={`Hoje: ${formatInteger(ag.hoje)} · próximos 7 dias: ${formatInteger(ag.proximos_7_dias)}`}
                    />
                </Col>
                <Col xs={12} sm={6} lg={4}>
                    <KpiCard
                        label="Atendimentos concluídos"
                        icon={faNotesMedical}
                        loading={busy}
                        value={formatMoney(at.valor_concluidas)}
                        current={at.valor_concluidas}
                        previous={at.valor_concluidas_periodo_anterior}
                        footer={`${formatInteger(at.concluidas)} concluído(s) · ticket ${formatMoney(at.ticket_medio)}`}
                    />
                </Col>
            </Row>

            <SectionTitle title="Agenda e atendimentos" />
            <Row className="g-3">
                <Col xs={12} xl={8}>
                    <AppointmentsChart data={ag.por_dia} periodo={periodo} loading={busy} />
                </Col>
                <Col xs={12} xl={4}>
                    <AppointmentStatus data={ag} loading={busy} />
                </Col>
                <Col xs={12} lg={6} xl={4}>
                    <UpcomingAppointments rows={ag.proximos} loading={busy} />
                </Col>
                <Col xs={12} lg={6} xl={4}>
                    <ProfessionalsTable rows={ag.por_profissional} loading={busy} />
                </Col>
                <Col xs={12} xl={4}>
                    <section className={estilos.card} aria-label="Ordens de serviço">
                        <div className={estilos.cardHeader}>
                            <div>
                                <h3 className={estilos.cardTitle}>Ordens de serviço</h3>
                                <p className={estilos.cardSubtitle}>Situação no período</p>
                            </div>
                        </div>
                        <div className={estilos.cardBody}>
                            {busy ? <div className={estilos.skeleton} style={{ height: 180 }} /> : (
                                <table className={estilos.table}>
                                    <thead><tr><th>Situação</th><th className={estilos.num}>Qtd.</th><th className={estilos.num}>Valor</th></tr></thead>
                                    <tbody>
                                        <tr><td><span className="sb-badge sb-badge-success">Concluídas</span></td><td className={estilos.num}>{formatInteger(at.concluidas)}</td><td className={estilos.num}>{formatMoney(at.valor_concluidas)}</td></tr>
                                        <tr><td><span className="sb-badge sb-badge-info">Em aberto</span></td><td className={estilos.num}>{formatInteger(at.abertas)}</td><td className={estilos.num}>{formatMoney(at.valor_abertas)}</td></tr>
                                        <tr><td><span className="sb-badge sb-badge-danger">Canceladas</span></td><td className={estilos.num}>{formatInteger(at.canceladas)}</td><td className={estilos.num}>-</td></tr>
                                    </tbody>
                                </table>
                            )}
                            <div className="mt-2 small"><Link to="/ordem/servico/painel">Ver ordens de serviço</Link></div>
                        </div>
                    </section>
                </Col>
            </Row>

            <SectionTitle title="Financeiro" />
            <Row className="g-3">
                <Col xs={12} xl={8}>
                    <CashFlowChart data={fluxo.mensal} loading={busy} />
                </Col>
                <Col xs={12} xl={4}>
                    <RankingChart
                        title="Recebimentos por forma de pagamento"
                        subtitle="Valores recebidos no período"
                        rows={rec.por_forma_pagamento}
                        labelKey="forma"
                        valueKey="valor"
                        valueLabel="Recebido"
                        loading={busy}
                        emptyMessage="Nenhum recebimento no período."
                    />
                </Col>
                <Col xs={12} md={6} xl={4}>
                    <PositionCard
                        title="Contas a receber"
                        data={data?.contas_receber}
                        loading={busy}
                        link="/financeiro/contas_receber"
                        linkLabel="Ver contas a receber"
                        overdueLabel="Inadimplência"
                    />
                </Col>
                <Col xs={12} md={6} xl={4}>
                    <PositionCard
                        title="Contas a pagar"
                        data={pagar}
                        loading={busy}
                        link="/financeiro/contas_pagar"
                        linkLabel="Ver contas a pagar"
                        overdueLabel="Em atraso"
                    />
                </Col>
                <Col xs={12} xl={4}>
                    <UpcomingPayables rows={pagar.proximos_vencimentos} loading={busy} hoje={periodo?.hoje} />
                </Col>
                <Col xs={12}>
                    <RankingChart
                        title="Despesas pagas por categoria"
                        subtitle="Pagamentos realizados no período"
                        rows={pagar.por_categoria}
                        labelKey="categoria_label"
                        valueKey="valor"
                        valueLabel="Pago"
                        loading={busy}
                        emptyMessage="Nenhum pagamento no período."
                        limit={8}
                    />
                </Col>
            </Row>
        </div>
    );
};

export default Dashboard;
