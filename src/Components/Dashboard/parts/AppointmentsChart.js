import React from 'react';
import { ResponsiveContainer, AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip } from 'recharts';
import ChartCard from './ChartCard.js';
import ChartTooltip from './ChartTooltip.js';
import estilos from '../Dashboard.module.css';
import { useChartPalette } from '../palette.js';
import { fillDailySeries, formatDayShort, formatDate, formatInteger } from '../utils.js';

/** Agendamentos por dia no período (uma série: o título nomeia, sem legenda). */
const AppointmentsChart = ({ data, periodo, loading }) => {
    const palette = useChartPalette();
    const rows = fillDailySeries(data, periodo?.inicio, periodo?.fim);
    const total = rows.reduce((sum, row) => sum + row.total, 0);
    const peak = rows.reduce((best, row) => (row.total > (best?.total ?? -1) ? row : best), null);

    const table = (
        <table className={estilos.table}>
            <thead><tr><th>Data</th><th className={estilos.num}>Agendamentos</th></tr></thead>
            <tbody>
                {rows.filter((row) => row.total > 0).map((row) => (
                    <tr key={row.data}><td>{formatDate(row.data)}</td><td className={estilos.num}>{formatInteger(row.total)}</td></tr>
                ))}
            </tbody>
        </table>
    );

    return (
        <ChartCard
            title="Agendamentos por dia"
            subtitle={peak && peak.total > 0 ? `Pico em ${formatDate(peak.data)} com ${formatInteger(peak.total)} agendamento(s)` : undefined}
            loading={loading}
            empty={total === 0}
            emptyMessage="Nenhum agendamento no período."
            table={table}
        >
            <ResponsiveContainer width="100%" height={260}>
                <AreaChart data={rows} margin={{ top: 8, right: 8, bottom: 0, left: -16 }}>
                    <defs>
                        <linearGradient id="dashAppointmentsFill" x1="0" y1="0" x2="0" y2="1">
                            <stop offset="0%" stopColor={palette.series1} stopOpacity={0.22} />
                            <stop offset="100%" stopColor={palette.series1} stopOpacity={0.02} />
                        </linearGradient>
                    </defs>
                    <CartesianGrid vertical={false} stroke={palette.grid} />
                    <XAxis
                        dataKey="data"
                        tickFormatter={formatDayShort}
                        tick={{ fill: palette.muted, fontSize: 12 }}
                        axisLine={false}
                        tickLine={false}
                        minTickGap={24}
                    />
                    <YAxis allowDecimals={false} tick={{ fill: palette.muted, fontSize: 12 }} axisLine={false} tickLine={false} width={48} />
                    <Tooltip
                        cursor={{ stroke: palette.muted, strokeDasharray: '3 3' }}
                        content={<ChartTooltip formatLabel={formatDate} formatValue={formatInteger} />}
                    />
                    <Area
                        type="monotone"
                        dataKey="total"
                        name="Agendamentos"
                        stroke={palette.series1}
                        strokeWidth={2}
                        fill="url(#dashAppointmentsFill)"
                        dot={false}
                        activeDot={{ r: 5, stroke: palette.surface, strokeWidth: 2 }}
                        isAnimationActive={false}
                    />
                </AreaChart>
            </ResponsiveContainer>
        </ChartCard>
    );
};

export default AppointmentsChart;
