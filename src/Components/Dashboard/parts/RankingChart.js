import React from 'react';
import { ResponsiveContainer, BarChart, Bar, XAxis, YAxis, Tooltip, LabelList } from 'recharts';
import ChartCard from './ChartCard.js';
import ChartTooltip from './ChartTooltip.js';
import estilos from '../Dashboard.module.css';
import { useChartPalette } from '../palette.js';
import { topWithOthers, formatMoney, formatMoneyShort, formatPercent, share } from '../utils.js';

/**
 * Ranking em barras horizontais (uma série, ordenado do maior para o menor; excedente vira "Outros").
 * rows: [{ [labelKey], [valueKey] }]
 */
const RankingChart = ({ title, subtitle, rows, labelKey, valueKey, valueLabel = 'Valor', loading, emptyMessage, limit = 6 }) => {
    const palette = useChartPalette();
    const data = topWithOthers(rows, { labelKey, valueKey, limit });
    const total = data.reduce((sum, row) => sum + row.value, 0);
    const height = Math.max(160, data.length * 40);

    const table = (
        <table className={estilos.table}>
            <thead><tr><th>{title}</th><th className={estilos.num}>{valueLabel}</th><th className={estilos.num}>%</th></tr></thead>
            <tbody>
                {data.map((row) => (
                    <tr key={row.label}>
                        <td>{row.label}</td>
                        <td className={estilos.num}>{formatMoney(row.value)}</td>
                        <td className={estilos.num}>{formatPercent(share(row.value, total))}</td>
                    </tr>
                ))}
            </tbody>
        </table>
    );

    return (
        <ChartCard title={title} subtitle={subtitle} loading={loading} empty={data.length === 0} emptyMessage={emptyMessage} table={table} height={height}>
            <ResponsiveContainer width="100%" height={height}>
                <BarChart data={data} layout="vertical" margin={{ top: 0, right: 72, bottom: 0, left: 0 }} barCategoryGap={8}>
                    <XAxis type="number" hide />
                    <YAxis
                        type="category"
                        dataKey="label"
                        width={150}
                        tick={{ fill: palette.text, fontSize: 12 }}
                        axisLine={false}
                        tickLine={false}
                    />
                    <Tooltip
                        cursor={{ fill: palette.cursor }}
                        content={<ChartTooltip formatValue={(value) => `${formatMoney(value)} (${formatPercent(share(value, total))})`} />}
                    />
                    <Bar dataKey="value" name={valueLabel} fill={palette.series1} radius={[0, 4, 4, 0]} maxBarSize={18} isAnimationActive={false}>
                        <LabelList dataKey="value" position="right" formatter={formatMoneyShort} fill={palette.text} fontSize={12} />
                    </Bar>
                </BarChart>
            </ResponsiveContainer>
        </ChartCard>
    );
};

export default RankingChart;
