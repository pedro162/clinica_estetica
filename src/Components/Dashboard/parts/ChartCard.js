import React from 'react';
import estilos from '../Dashboard.module.css';

/**
 * Cartão com título e, opcionalmente, alternância Gráfico/Tabela
 * (a tabela é a alternativa acessível ao gráfico: leitores de tela, daltonismo, impressão).
 */
const ChartCard = ({ title, subtitle, table, children, loading, empty, emptyMessage = 'Sem dados no período.', height = 260 }) => {
    const [view, setView] = React.useState('chart');
    const showTable = table && view === 'table';

    let content;
    if (loading) content = <div className={estilos.skeleton} style={{ height }} />;
    else if (empty) content = <div className={estilos.empty} style={{ minHeight: height }}>{emptyMessage}</div>;
    else content = showTable ? <div className={estilos.tableScroll} style={{ maxHeight: height + 40 }}>{table}</div> : children;

    return (
        <section className={estilos.card} aria-label={title}>
            <div className={estilos.cardHeader}>
                <div>
                    <h3 className={estilos.cardTitle}>{title}</h3>
                    {subtitle && <p className={estilos.cardSubtitle}>{subtitle}</p>}
                </div>
                {table && !loading && !empty && (
                    <div className={estilos.viewToggle} role="group" aria-label={`Visualização de ${title}`}>
                        <button type="button" aria-pressed={view === 'chart'} onClick={() => setView('chart')}>Gráfico</button>
                        <button type="button" aria-pressed={view === 'table'} onClick={() => setView('table')}>Tabela</button>
                    </div>
                )}
            </div>
            <div className={estilos.cardBody}>{content}</div>
        </section>
    );
};

export default ChartCard;
