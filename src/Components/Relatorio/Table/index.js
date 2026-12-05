import React from 'react';
import { Table as TableBootstrap } from 'react-bootstrap';
import Pagination from 'react-bootstrap/Pagination';
import Card from '../../Utils/Card/index.js';
import Load from '../../Utils/Load/index.js';
import MenuOpcoes from '../MenuOpcoes/index.js';
import { FORMAT_CALC_COD, FORMAT_MONEY } from '../../../functions/index.js';

/**
 * Tabela de resultados (desktop).
 * Clique na linha abre o menu de ações (`acoes` de cada linha), salvo com ignoreTableActions.
 * Células com `toSum` são totalizadas no rodapé (`isCoin` formata como moeda).
 */
const Table = ({
    titulosTableArr,
    ignoreTableActions,
    rowsTableArr,
    loading,
    botoesHeader,
    usePagination,
    nrPageAtual,
    previousPageRout,
    nextPageRout,
    firstPageRout,
    lastPageRout,
    totalPageCount,
    qtdItemsTo,
    qtdItemsTotal,
    title = 'Resultados',
}) => {
    const titulos = Array.isArray(titulosTableArr) ? titulosTableArr : [];
    const rows = Array.isArray(rowsTableArr) ? rowsTableArr : [];
    const [showModalOptions, setShowModalOptions] = React.useState(false);
    const [dataMenu, setDataMenu] = React.useState([]);

    // Totais do rodapé
    const totals = {};
    rows.forEach(({ celBodyTableArr = [] }) => {
        celBodyTableArr.forEach((cel, index) => {
            if (!cel?.toSum) return;
            const current = totals[index] ?? { valor: 0, isCoin: false };
            totals[index] = {
                valor: current.valor + Number(FORMAT_CALC_COD(cel.label)),
                isCoin: current.isCoin || Boolean(cel.isCoin),
            };
        });
    });
    const hasTotals = Object.keys(totals).length > 0;
    const colCount = Math.max(titulos.length, 1);

    const openActions = (acoes) => {
        if (ignoreTableActions || !Array.isArray(acoes) || acoes.length === 0) return;
        setDataMenu(acoes);
        setShowModalOptions(true);
    };

    const cardTitle = (
        <span className="sb-card-title">
            {title}
            {qtdItemsTotal > 0 && <span className="sb-count">{qtdItemsTotal}</span>}
        </span>
    );

    return (
        <>
            <Card title={cardTitle} propsCard={{ className: 'cardFilter' }} botoesHeader={botoesHeader} noFooter={true} bodyClassName="p-0">
                {loading ? (
                    <div className="py-5"><Load /></div>
                ) : (
                    <>
                        <div className="table-responsive">
                            <TableBootstrap hover size="sm" className="mb-0 sb-table">
                                {titulos.length > 0 && (
                                    <thead>
                                        <tr>
                                            {titulos.map((item, index) => (
                                                <th key={index} {...(item.props || {})}>{item.label ?? ''}</th>
                                            ))}
                                        </tr>
                                    </thead>
                                )}
                                <tbody>
                                    {rows.length > 0 ? rows.map((row, index) => {
                                        const { celBodyTableArr = [], propsRow = {}, acoes } = row;
                                        const id = Number(propsRow.id);
                                        const clickable = !ignoreTableActions && Array.isArray(acoes) && acoes.length > 0;

                                        return (
                                            <tr key={id > 0 ? id : `row-${index}`} {...propsRow} style={{ cursor: clickable || propsRow.onClick ? 'pointer' : 'default', ...(propsRow.style || {}) }}>
                                                {celBodyTableArr.map((cel, indexCel) => (
                                                    <td key={indexCel} {...(cel.props || {})} onClick={() => openActions(acoes)}>{cel.label ?? ''}</td>
                                                ))}
                                            </tr>
                                        );
                                    }) : (
                                        <tr>
                                            <td colSpan={colCount} className="sb-empty">
                                                <span className="sb-empty-title">Nenhum registro encontrado</span>
                                                <span>Ajuste os filtros e tente novamente.</span>
                                            </td>
                                        </tr>
                                    )}
                                </tbody>
                                {hasTotals && rows.length > 0 && (
                                    <tfoot>
                                        <tr>
                                            {titulos.map((_, index) => (
                                                <td key={index}>
                                                    {totals[index] ? (totals[index].isCoin ? FORMAT_MONEY(totals[index].valor) : totals[index].valor) : (index === 0 ? 'Total' : '')}
                                                </td>
                                            ))}
                                        </tr>
                                    </tfoot>
                                )}
                            </TableBootstrap>
                        </div>

                        {usePagination && rows.length > 0 && (
                            <div className="sb-pagination px-3 py-2">
                                {qtdItemsTo > 0 && qtdItemsTotal > 0 && (
                                    <span className="sb-pagination-info">Mostrando {qtdItemsTo} de {qtdItemsTotal}</span>
                                )}
                                <Pagination>
                                    <Pagination.First onClick={() => firstPageRout && firstPageRout()} />
                                    <Pagination.Prev onClick={() => previousPageRout && previousPageRout()} />
                                    <Pagination.Item active>Página {nrPageAtual || 1} de {totalPageCount || 1}</Pagination.Item>
                                    <Pagination.Next onClick={() => nextPageRout && nextPageRout()} />
                                    <Pagination.Last onClick={() => lastPageRout && lastPageRout()} />
                                </Pagination>
                            </div>
                        )}
                    </>
                )}
            </Card>
            <MenuOpcoes showModal={showModalOptions} setShowModal={setShowModalOptions} opcoes={dataMenu} />
        </>
    );
};

export default Table;
