import React from 'react';
import estilos from './OSMotivoCancelamento.module.css'
import useFetch from '../../Hooks/useFetch.js';
import { TOKEN_POST, CLIENT_ID, CLIENT_SECRET, CONSULTA_ALL_POST } from '../../api/endpoints/geral.js'
import { FORMAT_DATA_PT_BR } from '../../functions/index.js'
import { Col, Row } from 'react-bootstrap';
import Table from '../Relatorio/Table/index.js'
import Filter from '../Relatorio/Filter/index.js'
import Breadcrumbs from '../Helper/Breadcrumbs.js'
import { faHome, faSearch, faPlus, faUserCircle } from "@fortawesome/free-solid-svg-icons";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import Modal from '../Utils/Modal/index.js'
import Load from '../Utils/Load/index.js'
import { UserContex } from '../../Context/UserContex.js'
import FormOSMotivoCancelamento from './FormOSMotivoCancelamento/index.js'
import Cadastrar from './Cadastrar/index.js'
import Atualizar from './Atualizar/index.js'
import Excluir from './Excluir/index.js'
import Visualizar from './Visualizar/index.js'
import ListMobile from '../Relatorio/ListMobile/index.js'

const Include = ({ dataEstado, loadingData, nadaEncontrado, callBack, setMostarFiltros, idOSMotivoCancelamentoCriada, nextPage, setNextPage, usePagination, setUsePagination, totalPageCount, setTotalPageCount, requestAllOSMotivoCancelamentos, ...props }) => {

    const { data, error, request, loading } = useFetch();
    const [estado, setOSMotivoCancelamento] = React.useState([])
    const [showModalCriarOSMotivoCancelamento, setShowModalCriarConstula] = React.useState(false)
    const [consultaChoice, setOSMotivoCancelamentoChoice] = React.useState(null);
    const [atualizarOSMotivoCancelamento, setAtualizarOSMotivoCancelamento] = React.useState(false)
    const [cancelarOSMotivoCancelamento, setExcluirOSMotivoCancelamento] = React.useState(false)
    const [visualizarOSMotivoCancelamento, setVisualizarOSMotivoCancelamento] = React.useState(false)
    const [cadastrarOSMotivoCancelamento, setCadastrarOSMotivoCancelamento] = React.useState(false)
    const [acao, setAcao] = React.useState(null)
    const [nrPageAtual, setNrPageAtual] = React.useState(null)
    const [qtdItemsTo, setQtdItemsTo] = React.useState(null)
    const [qtdItemsTotal, setQtdItemsTotal] = React.useState(null)

    const { getToken, dataUser } = React.useContext(UserContex);
    const { type, is_system, tenant_id } = dataUser ? dataUser : {};

    const handleTotalPages = () => {
        if (Number(dataEstado?.data?.data?.last_page > 0)) {
            setTotalPageCount(dataEstado?.data?.data?.last_page)
        }
    }

    const handleTotalItems = () => {
        if (Number(estado?.data?.to > 0)) {
            setQtdItemsTo(estado?.data?.to)
        }

        if (Number(estado?.data?.total > 0)) {
            setQtdItemsTotal(estado?.data?.total)
        }
    }

    const nextPageRout = () => {
        if (estado?.data?.next_page_url) {
            setNextPage(estado?.data?.next_page_url)
        }
    }

    const previousPageRout = () => {
        if (estado?.data?.prev_page_url) {
            setNextPage(estado?.data?.prev_page_url)
        }
    }

    const firstPageRout = () => {
        if (estado?.data?.first_page_url) {
            setNextPage(estado?.data?.first_page_url)
        }
    }

    const lastPageRout = () => {
        if (estado?.data?.last_page_url) {
            setNextPage(estado?.data?.last_page_url)
        }
    }

    React.useEffect(() => {
        switch (acao) {
            case 'editar':
                if (consultaChoice > 0) {
                    setAtualizarOSMotivoCancelamento(true);
                } else {
                    setAtualizarOSMotivoCancelamento(false);
                }
                break;
            case 'excluir':
                if (consultaChoice > 0) {
                    setExcluirOSMotivoCancelamento(true);
                } else {
                    setExcluirOSMotivoCancelamento(false);
                }
                break;
            case 'visualizar':
                if (consultaChoice > 0) {
                    setVisualizarOSMotivoCancelamento(true);
                } else {
                    setVisualizarOSMotivoCancelamento(false);
                }
                break;
            default://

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

    const cancelarOSMotivoCancelamentoAction = (idOSMotivoCancelamento) => {
        setOSMotivoCancelamentoChoice(idOSMotivoCancelamento)
        setAcao('excluir')
        setExcluirOSMotivoCancelamento(true);
    }

    const visualizarOSMotivoCancelamentoAction = (idOSMotivoCancelamento) => {
        setOSMotivoCancelamentoChoice(idOSMotivoCancelamento)
        setAcao('visualizar')
        setVisualizarOSMotivoCancelamento(true);
    }

    const novaOSMotivoCancelamento = (idOSMotivoCancelamento) => {
        setOSMotivoCancelamentoChoice(idOSMotivoCancelamento)
        setAcao('consultar')
        setAtualizarOSMotivoCancelamento(true);
    }

    const gerarTableOSMotivoCancelamento = () => {

        let data = [];
        let dataOSMotivoCancelamento = estado

        if (dataOSMotivoCancelamento?.mensagem) {
            dataOSMotivoCancelamento = dataOSMotivoCancelamento?.mensagem;
        }

        if (dataOSMotivoCancelamento?.registro) {
            dataOSMotivoCancelamento = dataOSMotivoCancelamento?.registro;
        }

        if (dataOSMotivoCancelamento?.data) {
            dataOSMotivoCancelamento = dataOSMotivoCancelamento?.data;
        }

        if (dataOSMotivoCancelamento?.data) {
            dataOSMotivoCancelamento = dataOSMotivoCancelamento?.data;
        }

        if (dataOSMotivoCancelamento && Array.isArray(dataOSMotivoCancelamento) && dataOSMotivoCancelamento.length > 0) {
            for (let i = 0; !(i == dataOSMotivoCancelamento.length); i++) {
                let atual = dataOSMotivoCancelamento[i];
                if (atual) {
                    let line_style = {}
                    let acoesArr = [];
                    let btnExcluir = true;
                    let btnEditar = true;
                    let btnExames = true;
                    let btnDiagnostico = true;
                    let btnFicha = true;
                    let btnDetalhes = true;


                    if (type == 'external') {
                        btnExcluir = false;
                        btnEditar = false;

                    }

                    if (btnEditar) {
                        acoesArr.push({ acao: () => atualizarOSMotivoCancelamentoAction(atual.id), label: 'Editar', propsOption: {}, propsLabel: {} })
                    }

                    if (btnExcluir) {
                        acoesArr.push({ acao: () => cancelarOSMotivoCancelamentoAction(atual.id), label: 'Excluir', propsOption: {}, propsLabel: {} })
                    }

                    if (btnDetalhes) {
                        acoesArr.push({ acao: () => visualizarOSMotivoCancelamentoAction(atual.id), label: 'Visualizar', propsOption: {}, propsLabel: {} })
                    }

                    data.push(

                        {
                            propsRow: { id: (atual.id), style: { ...line_style } },
                            acoes: [
                                ...acoesArr
                            ],
                            celBodyTableArr: [
                                {

                                    label: atual.id,
                                    propsRow: {}
                                },
                                {

                                    label: atual?.motivo,
                                    propsRow: {}
                                },
                                {

                                    label: String(FORMAT_DATA_PT_BR(atual.created_at)).length > 0 && FORMAT_DATA_PT_BR(atual.created_at),
                                    propsRow: {}
                                },
                            ]
                        }

                    )

                }

            }
        }

        return data;
    }

    const gerarTitleTable = () => {
        let tableTitle = [
            {
                label: 'Código',
                props: { style: { minWidth: '50px' } }
            },
            {
                label: 'Motivo',
                props: { style: { minWidth: '50px' } }
            },
            {
                label: 'Data criação',
                props: { style: { minWidth: '50px' } }
            }
        ]

        return tableTitle;
    }


    const gerarListMobileRelatorio = () => {

        let data = [];
        let dataOSMotivoCancelamento = estado

        if (dataOSMotivoCancelamento?.mensagem) {
            dataOSMotivoCancelamento = dataOSMotivoCancelamento?.mensagem;
        }

        if (dataOSMotivoCancelamento?.registro) {
            dataOSMotivoCancelamento = dataOSMotivoCancelamento?.registro;
        }

        if (dataOSMotivoCancelamento?.data) {
            dataOSMotivoCancelamento = dataOSMotivoCancelamento?.data;
        }

        if (dataOSMotivoCancelamento?.data) {
            dataOSMotivoCancelamento = dataOSMotivoCancelamento?.data;
        }

        if (dataOSMotivoCancelamento && Array.isArray(dataOSMotivoCancelamento) && dataOSMotivoCancelamento.length > 0) {
            for (let i = 0; !(i == dataOSMotivoCancelamento.length); i++) {
                let atual = dataOSMotivoCancelamento[i];
                if (atual) {

                    let line_style = {}
                    let acoesArr = [];
                    let btnEditar = true;
                    let btnExcluir = true;
                    let btnDetalhes = true;

                    if (type == 'external') {
                        btnExcluir = false;
                        btnEditar = false;
                    }

                    if (btnEditar) {
                        acoesArr.push({ acao: () => atualizarOSMotivoCancelamentoAction(atual.id), label: 'Editar', propsOption: {}, propsLabel: {} })
                    }

                    if (btnExcluir) {
                        acoesArr.push({ acao: () => cancelarOSMotivoCancelamentoAction(atual.id), label: 'Excluir', propsOption: {}, propsLabel: {} })
                    }

                    if (btnDetalhes) {
                        acoesArr.push({ acao: () => visualizarOSMotivoCancelamentoAction(atual.id), label: 'Visualizar', propsOption: {}, propsLabel: {} })
                    }

                    data.push(

                        {
                            propsRow: { id: (atual.id), titleRow: atual?.id + ' - ' + atual?.name, style: { ...line_style } },
                            acoes: [
                                ...acoesArr
                            ],
                            title: <> <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '18pt', fontWeight: 'bolder' }} ><span><FontAwesomeIcon size={'lg'} icon={faUserCircle} /> {atual?.name} </span> </div> </>,
                            propsContainerTitulo: { md: '11', sm: '9', xs: '9' },
                            propsContainerButtons: { md: '1', sm: '4', xs: '2' },
                            acoesBottomCard: [

                            ],
                            celBodyTableArr: [
                                [

                                    {
                                        title: <span style={{ fontWeight: '480' }}>Código: </span>,
                                        label: atual?.cdCobrancaTipo,
                                        props: { style: { textAlign: 'left', fontWeight: 'bolder' }, md: '6', sm: '6', xs: '6' },
                                        toSum: 0,
                                        isCoin: 0,
                                    },
                                    {
                                        title: <span style={{ fontWeight: '480' }}>Tipo: </span>,
                                        label: atual?.motivo,
                                        props: { style: { textAlign: 'left', fontWeight: 'bolder' }, md: '6', sm: '6', xs: '6' },
                                        toSum: 0,
                                        isCoin: 0,
                                    },

                                ],



                            ]
                        }

                    )

                }

            }
        }

        return data;
    }

    React.useEffect(() => {
        setOSMotivoCancelamento(dataEstado?.data)
        setNrPageAtual(dataEstado?.data?.data?.current_page)
        handleTotalPages();
        handleTotalItems();
    }, [dataEstado])

    const rowsTableArr = gerarTableOSMotivoCancelamento();
    const titulosTableArr = gerarTitleTable();

    return (
        <>
            <Row>
                <Col xs="12" sm="12" md="12" className={'mobile_card_report py-4'} style={{ backgroundColor: '#FFF', }}>
                    <ListMobile
                        titulosTableArr={null}
                        rowsTableArr={gerarListMobileRelatorio()}
                        loading={loadingData}
                        nadaEncontrado={nadaEncontrado}
                        withoutFirstCol={true}
                        botoesHeader={[{ acao: () => setMostarFiltros(mostar => !mostar), label: '', propsAcoes: { className: 'btn btn-sm btn-secondary', style: { 'justifyContent': 'flex-end' } }, icon: <FontAwesomeIcon icon={faSearch} /> }]}
                        nextPage={nextPage}
                        setNextPage={setNextPage}
                        usePagination={usePagination}
                        setUsePagination={setUsePagination}
                        nextPageRout={nextPageRout}
                        previousPageRout={previousPageRout}
                        firstPageRout={firstPageRout}
                        nrPageAtual={nrPageAtual}
                        lastPageRout={lastPageRout}
                        totalPageCount={totalPageCount}
                        qtdItemsTo={qtdItemsTo}
                        qtdItemsTotal={qtdItemsTotal}
                    />

                </Col>

                <Col xs="12" sm="12" md="12" className={'default_card_report'}>
                    <Table
                        titulosTableArr={titulosTableArr}
                        rowsTableArr={rowsTableArr}
                        loading={loadingData}
                        botoesHeader={[]}
                        nextPage={nextPage}
                        setNextPage={setNextPage}
                        usePagination={usePagination}
                        setUsePagination={setUsePagination}
                        nextPageRout={nextPageRout}
                        previousPageRout={previousPageRout}
                        firstPageRout={firstPageRout}
                        nrPageAtual={nrPageAtual}
                        lastPageRout={lastPageRout}
                        totalPageCount={totalPageCount}
                        qtdItemsTo={qtdItemsTo}
                        qtdItemsTotal={qtdItemsTotal}
                    />
                </Col>
            </Row>
            {
                cadastrarOSMotivoCancelamento && <Cadastrar cadastrarOSMotivoCancelamento={cadastrarOSMotivoCancelamento} setCadastrarOSMotivoCancelamento={setCadastrarOSMotivoCancelamento} atualizarOSMotivoCancelamento={atualizarOSMotivoCancelamento} setAtualizarOSMotivoCancelamento={setAtualizarOSMotivoCancelamento} idOSMotivoCancelamento={consultaChoice} setIdOSMotivoCancelamento={setOSMotivoCancelamentoChoice} callback={requestAllOSMotivoCancelamentos} />
            }

            {
                atualizarOSMotivoCancelamento &&
                <Atualizar atualizarOSMotivoCancelamento={atualizarOSMotivoCancelamento} setAtualizarOSMotivoCancelamento={setAtualizarOSMotivoCancelamento} idOSMotivoCancelamento={consultaChoice} setIdOSMotivoCancelamento={setOSMotivoCancelamentoChoice} callback={requestAllOSMotivoCancelamentos} />
            }

            {
                cancelarOSMotivoCancelamento &&
                <Excluir cancelarOSMotivoCancelamento={cancelarOSMotivoCancelamento} setExcluirOSMotivoCancelamento={setExcluirOSMotivoCancelamento} idOSMotivoCancelamento={consultaChoice} setIdOSMotivoCancelamento={setOSMotivoCancelamentoChoice} callback={requestAllOSMotivoCancelamentos} />
            }

            {
                visualizarOSMotivoCancelamento &&
                <Visualizar visualizarOSMotivoCancelamento={visualizarOSMotivoCancelamento} setVisualizarOSMotivoCancelamento={setVisualizarOSMotivoCancelamento} idOSMotivoCancelamento={consultaChoice} setIdOSMotivoCancelamento={setOSMotivoCancelamentoChoice} callback={requestAllOSMotivoCancelamentos} />
            }

        </>
    )
}

export default Include;