import React from 'react';
import estilos from './OSMotivoCancelamento.module.css'
import useFetch from '../../Hooks/useFetch.js';
import { TOKEN_POST, CLIENT_ID, CLIENT_SECRET, MOTIVOS_CANCEL_OS_ALL_POST, FILIAIS_ALL_POST, RECORD_NUMBER_PER_REQUEST } from '../../api/endpoints/geral.js'
import { FORMAT_DATA_PT_BR } from '../../functions/index.js'
import { IS_MOBILE, MOBILE_WITH, isMobileYet, WINDOW_WIDTH } from '../../var/index.js'
import { Col, Row, Button } from 'react-bootstrap';
import Table from '../Relatorio/Table/index.js'
import Filter from '../Relatorio/Filter/index.js'
import Breadcrumbs from '../Helper/Breadcrumbs.js'
import { faHome, faSearch, faPlus, faTimes, faChevronUp, faChevronDown, faBroom } from "@fortawesome/free-solid-svg-icons";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import Modal from '../Utils/Modal/index.js'
import Load from '../Utils/Load/index.js'
import { UserContex } from '../../Context/UserContex.js'
import FormOSMotivoCancelamento from './FormOSMotivoCancelamento/index.js'
import Cadastrar from './Cadastrar/index.js'
import Atualizar from './Atualizar/index.js'
import Cancelar from './Excluir/index.js'
import Include from './include.js';
import FormControlInput from '../FormControl/index.js'
import { Link } from 'react-router-dom/cjs/react-router-dom.min';

const OSMotivoCancelamento = (props) => {

    const { data, error, request, loading } = useFetch();
    const [estado, setOSMotivoCancelamento] = React.useState([])
    const [showModalCriarOSMotivoCancelamento, setShowModalCriarConstula] = React.useState(false)
    const [consultaChoice, setOSMotivoCancelamentoChoice] = React.useState(null);
    const [atualizarOSMotivoCancelamento, setAtualizarOSMotivoCancelamento] = React.useState(false)
    const [cancelarOSMotivoCancelamento, setCancelarOSMotivoCancelamento] = React.useState(false)
    const [cadastrarOSMotivoCancelamento, setCadastrarOSMotivoCancelamento] = React.useState(false)
    const [mostarFiltros, setMostarFiltros] = React.useState(true)
    const [acao, setAcao] = React.useState(null)
    const [motivo, setMotivo] = React.useState('')
    const [codigoPessoa, setCodigoPessoa] = React.useState(null)
    const [profissional, setProfissional] = React.useState('')
    const [codigoProfissional, setCodigoProfissional] = React.useState(null)
    const [codigoOSMotivoCancelamento, setCodigoOSMotivoCancelamento] = React.useState(null)
    const [codigoFilial, setCodigoFilial] = React.useState(null)
    const [status, setStatus] = React.useState(null)
    const [prioridade, setPrioridade] = React.useState(null)
    const [historico, setHistorico] = React.useState(null)
    const [tipo, setTipo] = React.useState(null)
    const [dtInicio, setDtInicio] = React.useState(null)
    const [dtFim, setDtFim] = React.useState(null)
    const [filtroMobile, setFiltroMobile] = React.useState(null)
    const [nadaEncontrado, setNadaEncontrado] = React.useState(false)
    const [ordenacao, setOrdenacao] = React.useState('')
    const [filtroAbertas, setFiltroAbertas] = React.useState(false)
    const [filtroConcluidas, setFiltroConcluidas] = React.useState(false)
    const [filtroCanceladas, setFiltroCanceladas] = React.useState(false)
    const [filtroRemarcadas, setFiltroRemarcadas] = React.useState(false)
    const [nextPage, setNextPage] = React.useState(null)
    const [totalPageCount, setTotalPageCount] = React.useState(null)
    const [usePagination, setUsePagination] = React.useState(true)
    const [qtdItemsPerPage, setQtdItemsPerPage] = React.useState(RECORD_NUMBER_PER_REQUEST)
    const [appliedFilters, setAppliedFilters] = React.useState([])
    const [dataFiliais, setDataFiliais] = React.useState([])

    const { getToken, dataUser, isMobile } = React.useContext(UserContex);

    const { type, is_system, tenant_id } = dataUser ? dataUser : {};

    if (type == 'external') {

    }

    const handleSearch = (ev) => {
        if (ev.key === "Enter") {
            requestAllOSMotivoCancelamentos();
        }
    }

    const setName = ({ target }) => {
        setMotivo(target.value)
    }

    const handleNameFilter = ({ target }) => {
        setMotivo(target.value)
    }

    const handleFiltroMobile = ({ target }) => {
        setFiltroMobile(target.value)
    }

    const handleCodigoOSMotivoCancelamentoFilter = ({ target }) => {
        setCodigoOSMotivoCancelamento(target.value)
    }

    const setOrdenacaoFiltro = ({ target }) => {

        setOrdenacao(target.value)
    }

    const filtersArr = [
        {
            type: 'text',
            options: [],
            hasLabel: true,
            contentLabel: 'Código',
            atributsFormLabel: {},
            atributsContainer: { xs: "12", sm: "12", md: "2", className: 'mb-2' },
            atributsFormControl: { 'type': 'text', size: "sm", 'name': 'id', value: codigoOSMotivoCancelamento, onChange: handleCodigoOSMotivoCancelamentoFilter, onBlur: handleCodigoOSMotivoCancelamentoFilter, onKeyUp: handleSearch },

        },
        {
            type: 'text',
            options: [],
            hasLabel: true,
            contentLabel: 'Nome',
            atributsFormLabel: {},
            atributsContainer: { xs: "12", sm: "12", md: "2", className: 'mb-2' },
            atributsFormControl: { 'type': 'text', size: "sm", name: 'motivo', value: motivo, onChange: handleNameFilter, onBlur: handleNameFilter, onKeyUp: handleSearch },

        },
        {
            type: 'select',
            options: [{ 'label': 'Selecione...', 'value': '' }, { 'label': 'Código A-Z', 'value': 'id-asc' }, { 'label': 'Código Z-A', 'value': 'id-desc' },],
            hasLabel: true,
            contentLabel: 'Classificar',
            atributsFormLabel: {},
            atributsContainer: { xs: "12", sm: "12", md: "2", className: 'mb-2' },
            atributsFormControl: { 'type': 'select', size: "sm", 'ordem': ordenacao, value: ordenacao, onChange: setOrdenacaoFiltro, onBlur: setOrdenacaoFiltro, onKeyUp: handleSearch },

        },
    ]

    const acoesBottomCard = [
        {
            label: 'Pesquisar',
            icon: <FontAwesomeIcon icon={faSearch} />,
            props: { onClick: () => requestAllOSMotivoCancelamentos(), className: 'btn btn-sm botao_success' }
        },
        {
            label: 'Limpar',
            icon: <FontAwesomeIcon icon={faBroom} />,
            props: { onClick: () => limparFiltros(), className: 'btn btn-sm btn-secondary mx-2' }
        },
        {
            label: 'Cadastrar',
            icon: <FontAwesomeIcon icon={faPlus} />,
            props: { onClick: () => setCadastrarOSMotivoCancelamento(true), className: 'btn btn-sm mx-2 btn-secondary' }
        }
    ];

    const acoesHeaderCard = [
        {
            label: '',
            icon: <FontAwesomeIcon icon={(mostarFiltros ? faChevronDown : faChevronUp)} />,
            props: { onClick: () => { setMostarFiltros(!mostarFiltros); }, className: 'btn btn-sm btn-secondary' },
        },
    ];

    React.useEffect(() => {
        switch (acao) {
            case 'editar':
                if (consultaChoice > 0) {
                    setAtualizarOSMotivoCancelamento(true);
                } else {
                    setAtualizarOSMotivoCancelamento(false);
                }
                break;
            case 'cancelar':
                if (consultaChoice > 0) {
                    setCancelarOSMotivoCancelamento(true);
                } else {
                    setCancelarOSMotivoCancelamento(false);
                }
                break;
            default:

                break;

        }

    }, [consultaChoice, acao])

    React.useEffect(() => {

        if (cadastrarOSMotivoCancelamento == true) {
            setShowModalCriarConstula(true);
        } else {
            setShowModalCriarConstula(false);
        }

    }, [cadastrarOSMotivoCancelamento])

    const atualizarOSMotivoCancelamentoAction = (idOSMotivoCancelamento) => {
        setOSMotivoCancelamentoChoice(idOSMotivoCancelamento)
        setAcao('editar')
        setAtualizarOSMotivoCancelamento(true);
    }

    const novaOSMotivoCancelamento = (idOSMotivoCancelamento) => {
        setOSMotivoCancelamentoChoice(idOSMotivoCancelamento)
        setAcao('consultar')
        setAtualizarOSMotivoCancelamento(true);
    }

    const limparFiltros = () => {
        setMotivo('');
        setFiltroMobile('');
        setCodigoOSMotivoCancelamento('');
        setFiltroMobile('');
        setOrdenacao('');
        setAppliedFilters([]);
    }

    const removeFilter = (key) => {
        setAppliedFilters(prevFilters => {
            const updatedFilters = { ...prevFilters };
            delete updatedFilters[key];
            return updatedFilters;
        });
    }

    const montarFiltro = () => {
        let filtros = {}
        let detalhesFiltros = {}

        if (usePagination) {
            filtros['usePaginate'] = 1;
            filtros['nr_itens_per_page'] = qtdItemsPerPage;
        }

        if (codigoOSMotivoCancelamento) {
            filtros['id'] = codigoOSMotivoCancelamento;
            detalhesFiltros['id'] = {
                label: 'Código',
                value: codigoOSMotivoCancelamento,
                resetFilter: () => { setCodigoOSMotivoCancelamento(''); removeFilter('id') },
            };
        }

        if (motivo) {
            filtros['movivo'] = motivo;
            detalhesFiltros['movivo'] = {
                label: 'Movivo',
                value: motivo,
                resetFilter: () => { setMotivo(''); removeFilter('movivo') },
            };
        }

        if (filtroMobile) {
            filtros['name'] = filtroMobile;
            detalhesFiltros['name'] = {
                label: 'Filtro',
                value: filtroMobile,
                resetFilter: () => { setFiltroMobile(''); removeFilter('name'); },
            };
        }

        if (ordenacao) {
            filtros['ordem'] = ordenacao;
            detalhesFiltros['ordem'] = {
                label: 'Ordem',
                value: ordenacao,
                resetFilter: () => { setOrdenacao(''); removeFilter('ordem'); },
            };
        }

        return { filtros, detalhesFiltros };
    }

    const requestAllFilials = async () => {
        setDataFiliais([])
        let { url, options } = FILIAIS_ALL_POST({}, getToken());
        const { response, json } = await request(url, options);
        
        if (json) {
            setDataFiliais(json)
        }
    }

    const requestAllOSMotivoCancelamentos = async () => {
        setOSMotivoCancelamento([])

        let { filtros, detalhesFiltros } = montarFiltro();
        setAppliedFilters(detalhesFiltros)
        let { url, options } = MOTIVOS_CANCEL_OS_ALL_POST({ ...filtros }, getToken());

        if (nextPage) {
            url = nextPage;
        }

        const { response, json } = await request(url, options);

        if (json) {
            setOSMotivoCancelamento(json)

            if (json?.mensagem && json?.mensagem.length > 0) {
                setNadaEncontrado(false)
            } else {
                setNadaEncontrado(true)
            }

        } else {
            setNadaEncontrado(true)
        }
    }

    React.useEffect(() => {

        const requestDataConfigEffect = async () => {
            await requestAllFilials()
        }
        const requestAllOSMotivoCancelamentosEffect = async () => {
            await requestAllOSMotivoCancelamentos();
        }

        requestDataConfigEffect();
        requestAllOSMotivoCancelamentosEffect();
    }, [filtroConcluidas, filtroCanceladas, filtroAbertas, filtroRemarcadas, nextPage, setNextPage])

    return (
        <>
            <Breadcrumbs
                items={[
                    {
                        props: {},
                        label: <> <Link className={null} to={'/home/painel'}>Início</Link></>
                    },
                    {
                        props: {},
                        label: 'Motivos de Cancelamento'
                    }
                ]}
                buttonFiltroMobile={true}
                setMostarFiltros={setMostarFiltros}
                mostarFiltros={mostarFiltros}
            />
            <Row>
                {
                    (
                        <>

                            <Col xs="12" sm="12" md="12" className={'default_card_report mb-4'} >
                                <Filter
                                    filtersArr={filtersArr}
                                    actionsArr={acoesBottomCard}
                                    mostarFiltros={mostarFiltros}
                                    setMostarFiltros={setMostarFiltros}
                                    botoesHeader={acoesHeaderCard}
                                    activeFilters={appliedFilters}
                                />
                            </Col>
                            <Col xs="12" sm="12" md="12" className={'mobile_card_report pt-4'} style={{ backgroundColor: '#FFF' }}>
                                <Row className={''} >
                                    <Col className={'mx-2'}  >
                                        <Row style={{ borderRadius: '24px 24px 24px 24px', border: '1px solid #000' }}>
                                            <Col xs="11" sm="11" md="11" >
                                                <FormControlInput
                                                    data={
                                                        {
                                                            atributsFormControl: {
                                                                type: 'input',
                                                                placeholder: 'Search...',
                                                                style: {
                                                                    border: 'none',
                                                                    outline: '0',
                                                                    'box-shadow': '0 0 0 0',
                                                                    height: '50px',
                                                                    borderRadius: '24px 24px 24px 24px'

                                                                },
                                                                onChange: (ev) => { handleFiltroMobile(ev); },
                                                                onBlur: (ev) => { handleFiltroMobile(ev); },
                                                                onKeyUp: (ev) => {

                                                                    if (ev.key === "Enter") {
                                                                        requestAllOSMotivoCancelamentos();
                                                                    }
                                                                },
                                                                value: filtroMobile

                                                            }
                                                        }
                                                    }
                                                />
                                            </Col>

                                            <Col xs="1" sm="1" md="1" style={{ textAlign: 'left', alignItems: 'center', justifyContent: 'center', margin: 'auto', padding: '0' }} >
                                                <FontAwesomeIcon onClick={() => { requestAllOSMotivoCancelamentos(); }} size={'lg'} icon={faSearch} />
                                            </Col>
                                        </Row>
                                    </Col>
                                </Row>

                                <Row className={'my-2'}>
                                    <Col>
                                        <Row>
                                            <Col><span style={{ fontWeight: 'bolder', fontSize: '14pt' }} >Ações</span></Col>
                                        </Row>

                                        <div>
                                            <hr style={{ margin: '0', padding: '0' }} />
                                        </div>
                                    </Col>
                                </Row>
                                <Row>
                                    <div style={{ display: 'flex', flexDirection: 'collumn', flexWrap: 'wrap' }}>
                                        <Button style={{ borderRadius: '50px', marginBottom: '10px', marginRight: '0.4rem' }} className={'btn btn-sm btn-secondary'} onClick={() => { setCadastrarOSMotivoCancelamento(true); }} ><FontAwesomeIcon icon={faPlus} /> Motivo de Cancelamento</Button>
                                    </div>
                                </Row>
                            </Col>
                        </>
                    )
                }
                <Col xs="12" sm="12" md="12" style={{ backgroundColor: '#FFF' }} className={'pt-3 mobile_card_report'} >
                    <Row>
                        <Col><span style={{ fontWeight: 'bolder', fontSize: '14pt' }} >Resultado</span></Col>
                    </Row>
                    <div>
                        <hr style={{ margin: '0', padding: '0' }} />
                    </div>
                </Col>

                <Col xs="12" sm="12" md={12}>
                    <Include
                        dataEstado={estado}
                        loadingData={loading}
                        callBack={requestAllOSMotivoCancelamentos}
                        requestAllOSMotivoCancelamentos={requestAllOSMotivoCancelamentos}
                        setMostarFiltros={setMostarFiltros}
                        idOSMotivoCancelamentoCriada={consultaChoice}
                        nadaEncontrado={nadaEncontrado}
                        nextPage={nextPage}
                        setNextPage={setNextPage}
                        usePagination={usePagination}
                        setUsePagination={setUsePagination}
                        totalPageCount={totalPageCount}
                        setTotalPageCount={setTotalPageCount}
                    />
                </Col>
            </Row>

            {
                cadastrarOSMotivoCancelamento && <Cadastrar cadastrarOSMotivoCancelamento={cadastrarOSMotivoCancelamento} setCadastrarOSMotivoCancelamento={setCadastrarOSMotivoCancelamento} atualizarOSMotivoCancelamento={atualizarOSMotivoCancelamento} setAtualizarOSMotivoCancelamento={setAtualizarOSMotivoCancelamento} idOSMotivoCancelamento={consultaChoice} setIdOSMotivoCancelamento={setOSMotivoCancelamentoChoice} callback={requestAllOSMotivoCancelamentos} />
            }
        </>

    )
}

export default OSMotivoCancelamento;