import React from 'react';
import { Col, Row } from 'react-bootstrap';
import Table from '../Relatorio/Table/index.js';
import ListMobile from '../Relatorio/ListMobile/index.js';

const renderCell = (column, row) => (column.render ? column.render(row) : row?.[column.key]);

/**
 * Listagem padrão: tabela no desktop e lista em cards no mobile,
 * a partir de uma única definição de colunas.
 *
 * columns: [{ label, key?, render?(row), mobile?: true }]
 *   - `mobile: false` oculta a coluna nos cards do mobile.
 * getActions(row): [{ label, acao }]  -> menu exibido ao clicar na linha.
 * mobileTitle(row): título do card no mobile.
 * list: retorno de useCrudList().
 * onSelect(row): modo "seletor" (ex.: busca dentro de outro formulário) —
 *   chamado ao clicar na linha. Use junto com ignoreTableActions.
 */
const CrudList = ({ columns, getActions, mobileTitle, list, ignoreTableActions, onSelect, botoesHeaderMobile = [] }) => {
    const { rows, loading, nadaEncontrado, pagination } = list;

    const toActions = (row) => (getActions ? getActions(row) : []).map((action) => ({
        propsOption: {},
        propsLabel: {},
        ...action,
    }));

    const tableTitles = columns.map((column) => ({
        label: column.label,
        props: { style: { minWidth: column.minWidth || '50px' } },
    }));

    const tableRows = rows.map((row) => ({
        propsRow: {
            id: row.id,
            onClick: onSelect ? () => onSelect(row) : undefined,
            style: onSelect ? { cursor: 'pointer' } : undefined,
        },
        acoes: toActions(row),
        celBodyTableArr: columns.map((column) => ({
            label: renderCell(column, row),
            propsRow: {},
        })),
    }));

    const mobileRows = rows.map((row) => ({
        propsRow: {
            id: row.id,
            titleRow: mobileTitle ? mobileTitle(row) : `${row.id}`,
            ...(onSelect ? { onClick: () => onSelect(row) } : {}),
        },
        acoes: toActions(row),
        celBodyTableArr: [
            columns
                .filter((column) => column.mobile !== false)
                .map((column) => ({
                    title: <span className="text-muted">{column.label}: </span>,
                    label: renderCell(column, row),
                    props: { xs: '6', sm: '6', md: '6', className: 'mb-1' },
                })),
        ],
    }));

    return (
        <Row>
            <Col xs="12" className={'mobile_card_report py-3'} style={{ backgroundColor: 'var(--sb-surface)' }}>
                <ListMobile
                    rowsTableArr={mobileRows}
                    loading={loading}
                    nadaEncontrado={nadaEncontrado}
                    withoutFirstCol={true}
                    ignoreTableActions={ignoreTableActions}
                    botoesHeader={botoesHeaderMobile}
                    {...pagination}
                />
            </Col>

            <Col xs="12" className={'default_card_report'}>
                <Table
                    titulosTableArr={tableTitles}
                    rowsTableArr={tableRows}
                    loading={loading}
                    nadaEncontrado={nadaEncontrado}
                    ignoreTableActions={ignoreTableActions}
                    botoesHeader={[]}
                    {...pagination}
                />
            </Col>
        </Row>
    );
};

export default CrudList;
