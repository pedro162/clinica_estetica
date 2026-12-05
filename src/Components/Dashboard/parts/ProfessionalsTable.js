import React from 'react';
import ChartCard from './ChartCard.js';
import estilos from '../Dashboard.module.css';
import { formatInteger, formatPercent, share, toNumber } from '../utils.js';

/** Agendamentos por profissional no período, com a taxa de conclusão de cada um. */
const ProfessionalsTable = ({ rows, loading }) => {
    const items = Array.isArray(rows) ? rows : [];
    const max = items.reduce((best, row) => Math.max(best, toNumber(row.total)), 0);

    return (
        <ChartCard
            title="Agendamentos por profissional"
            subtitle="Volume e taxa de conclusão no período"
            loading={loading}
            empty={items.length === 0}
            emptyMessage="Nenhum agendamento com profissional no período."
            height={220}
        >
            <div className={estilos.tableScroll}>
                <table className={estilos.table}>
                    <thead>
                        <tr>
                            <th>Profissional</th>
                            <th className={estilos.num}>Agendamentos</th>
                            <th className={estilos.num}>Finalizados</th>
                            <th className={estilos.num}>Conclusão</th>
                        </tr>
                    </thead>
                    <tbody>
                        {items.map((row) => (
                            <tr key={row.profissional_id ?? row.profissional}>
                                <td>
                                    {row.profissional || 'Não informado'}
                                    <div className={estilos.positionBar} aria-hidden="true" style={{ marginTop: 4 }}>
                                        <div
                                            className={estilos.positionBarFill}
                                            style={{ width: `${share(row.total, max)}%`, background: 'var(--sb-primary)' }}
                                        />
                                    </div>
                                </td>
                                <td className={estilos.num}>{formatInteger(row.total)}</td>
                                <td className={estilos.num}>{formatInteger(row.finalizados)}</td>
                                <td className={estilos.num}>{formatPercent(share(row.finalizados, row.total))}</td>
                            </tr>
                        ))}
                    </tbody>
                </table>
            </div>
        </ChartCard>
    );
};

export default ProfessionalsTable;
