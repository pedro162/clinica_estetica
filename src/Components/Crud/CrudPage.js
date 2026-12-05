import React from 'react';
import { Col, Row, Button } from 'react-bootstrap';
import { Link } from 'react-router-dom';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faSearch, faPlus, faChevronUp, faChevronDown, faEraser } from '@fortawesome/free-solid-svg-icons';
import Filter from '../Relatorio/Filter/index.js';
import Breadcrumbs from '../Helper/Breadcrumbs.js';
import MobileSearch from './MobileSearch.js';

/**
 * Estrutura padrão de uma tela de listagem:
 * breadcrumbs + card de filtros (desktop) + busca rápida (mobile) + conteúdo.
 *
 * fields: [{ name, label, type?: 'text'|'select'|'number'|'date', options?, md? }]
 * filtersState: retorno de useCrudFilters()
 * breadcrumbs: [{ label, to? }] (o "Início" é adicionado automaticamente)
 * mobileSearchField: nome do filtro usado na busca rápida do mobile
 * onCadastrar / cadastrarLabel: botão de cadastro (omitir para esconder)
 * hideHeader: oculta breadcrumbs e título (tela aberta dentro de um modal ou como seletor)
 */
const CrudPage = ({
    title,
    breadcrumbs = [],
    fields = [],
    filtersState,
    mobileSearchField = 'name',
    mobileSearchPlaceholder = 'Pesquisar...',
    onCadastrar,
    cadastrarLabel = 'Cadastrar',
    hideHeader = false,
    children,
}) => {
    const [mostrarFiltros, setMostrarFiltros] = React.useState(true);
    const { filters, setFilterValue, appliedFilters, pesquisar, limpar, bind } = filtersState;

    const filtersArr = fields.map(({ name, label, type = 'text', options = [], md = '2' }) => ({
        type,
        options,
        hasLabel: true,
        contentLabel: label,
        atributsFormLabel: {},
        atributsContainer: { xs: '12', sm: '12', md, className: 'mb-2' },
        atributsFormControl: { type, size: 'sm', ...bind(name) },
    }));

    const acoesBottomCard = [
        {
            label: 'Limpar',
            icon: <FontAwesomeIcon icon={faEraser} />,
            props: { onClick: limpar, className: 'btn btn-sm btn-outline-secondary' },
        },
        {
            label: 'Pesquisar',
            icon: <FontAwesomeIcon icon={faSearch} />,
            props: { onClick: () => pesquisar(), className: 'btn btn-sm botao_success' },
        },
    ];

    const botaoCadastrar = onCadastrar && (
        <Button variant="primary" size="sm" className="px-3" onClick={onCadastrar}>
            <FontAwesomeIcon icon={faPlus} /> {cadastrarLabel}
        </Button>
    );

    const acoesHeaderCard = [
        {
            label: '',
            icon: <FontAwesomeIcon icon={mostrarFiltros ? faChevronUp : faChevronDown} />,
            props: { onClick: () => setMostrarFiltros(!mostrarFiltros), className: 'btn btn-sm btn-light', title: mostrarFiltros ? 'Recolher filtros' : 'Expandir filtros' },
        },
    ];

    return (
        <>
            {!hideHeader ? (
                <div className="sb-page-header">
                    <div>
                        <Breadcrumbs
                            items={[
                                { props: {}, label: <Link to={'/home/painel'}>Início</Link> },
                                ...breadcrumbs.map(({ label, to }) => ({ props: {}, label: to ? <Link to={to}>{label}</Link> : label })),
                                { props: { active: true }, label: title },
                            ]}
                        />
                        <h1 className="sb-page-title">{title}</h1>
                    </div>
                    {botaoCadastrar && <div className="sb-page-actions">{botaoCadastrar}</div>}
                </div>
            ) : (
                botaoCadastrar && <div className="d-flex justify-content-end mb-2">{botaoCadastrar}</div>
            )}

            <Row>
                <Col xs="12" className={'default_card_report mb-4'}>
                    <Filter
                        filtersArr={filtersArr}
                        actionsArr={acoesBottomCard}
                        mostarFiltros={mostrarFiltros}
                        setMostarFiltros={setMostrarFiltros}
                        botoesHeader={acoesHeaderCard}
                        activeFilters={appliedFilters}
                    />
                </Col>

                <Col xs="12" className={'mobile_card_report mb-3'}>
                    <MobileSearch
                        value={filters[mobileSearchField]}
                        onChange={(value) => setFilterValue(mobileSearchField, value)}
                        onSearch={() => pesquisar()}
                        placeholder={mobileSearchPlaceholder}
                    />
                </Col>

                <Col xs="12">
                    {children}
                </Col>
            </Row>
        </>
    );
};

export default CrudPage;
