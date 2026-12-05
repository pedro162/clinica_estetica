import React from 'react';
import { ResponsiveContainer, BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip } from 'recharts';
import ChartCard from './ChartCard.js';
import ChartTooltip from './ChartTooltip.js';
import Legend from './Legend.js';
import estilos from '../Dashboard.module.css';
import { useChartPalette } from '../palette.js';
import { formatMonth, formatMoney, formatMoneyShort, toNumber } from '../utils.js';

/**
 * Fluxo de caixa realizado dos últimos 6 meses: recebido × pago (barras agrupadas, um único eixo).
 * O saldo do mês aparece no tooltip e na tabela.
 */
const CashFlowChart = ({ data, loading }) => {
    const palette = useChartPalette();
    const rows = (Array.isArray(data) ? data : []).map((row) => ({
        mes: row.mes,
        recebido: toNumber(row.recebido),
        pago: toNumber(row.pago),
        saldo: toNumber(row.saldo),
    }));
    const empty = rows.every((row) => row.recebido === 0 && row.pago === 0);

    const tooltipLabel = (label, payload) => {
        const saldo = payload?.[0]?.payload?.saldo ?? 0;
        return `${formatMonth(label)} · saldo ${formatMoney(saldo)}`;
    };

    const table = (
        <table className={estilos.table}>
            <thead>
                <tr><th>Mês</th><th className={estilos.num}>Recebido</th><th className={estilos.num}>Pago</th><th className={estilos.num}>Saldo</th></tr>
            </thead>
            <tbody>
                {rows.map((row) => (
                    <tr key={row.mes}>
                        <td>{formatMonth(row.mes)}</td>
                        <td className={estilos.num}>{formatMoney(row.recebido)}</td>
                        <td className={estilos.num}>{formatMoney(row.pago)}</td>
                        <td className={estilos.num}>{formatMoney(row.saldo)}</td>
                    </tr>
                ))}
            </tbody>
        </table>
    );

    return (
        <ChartCard
            title="Fluxo de caixa — últimos 6 meses"
            subtitle="Valores efetivamente recebidos e pagos (baixas)"
            loading={loading}
            empty={empty}
            emptyMessage="Nenhum recebimento ou pagamento nos últimos 6 meses."
            table={table}
            height={280}
        >
            <Legend items={[{ label: 'Recebido', color: palette.series1 }, { label: 'Pago', color: palette.series2 }]} />
            <ResponsiveContainer width="100%" height={260}>
                <BarChart data={rows} margin={{ top: 8, right: 8, bottom: 0, left: 4 }} barGap={2} barCategoryGap="28%">
                    <CartesianGrid vertical={false} stroke={palette.grid} />
                    <XAxis dataKey="mes" tickFormatter={formatMonth} tick={{ fill: palette.muted, fontSize: 12 }} axisLine={false} tickLine={false} />
                    <YAxis tickFormatter={formatMoneyShort} tick={{ fill: palette.muted, fontSize: 12 }} axisLine={false} tickLine={false} width={76} />
                    <Tooltip cursor={{ fill: palette.cursor }} content={<ChartTooltip formatLabel={tooltipLabel} formatValue={formatMoney} />} />
                    <Bar dataKey="recebido" name="Recebido" fill={palette.series1} radius={[4, 4, 0, 0]} maxBarSize={22} isAnimationActive={false} />
                    <Bar dataKey="pago" name="Pago" fill={palette.series2} radius={[4, 4, 0, 0]} maxBarSize={22} isAnimationActive={false} />
                </BarChart>
            </ResponsiveContainer>
        </ChartCard>
    );
};

export default CashFlowChart;
