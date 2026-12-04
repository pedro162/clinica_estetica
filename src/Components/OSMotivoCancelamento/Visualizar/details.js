import React from 'react';
import { Col, Row, Table } from 'react-bootstrap';
import Modal from '../../Utils/Modal/index.js'
import useFetch from '../../../Hooks/useFetch.js';
import { UserContex } from '../../../Context/UserContex.js'
import Required from '../../FormControl/Required.js';
import Load from '../../Utils/Load/index.js'
import AlertaDismissible from '../../Utils/Alerta/AlertaDismissible.js'
import { FORMAT_DATA_PT_BR } from '../../../functions/index.js'
import estilos from './Visualizar.module.css'
import Swal from 'sweetalert2'

import { TOKEN_POST, CLIENT_ID, CLIENT_SECRET, CONSULTA_SAVE_POST, CONSULTA_ALL_POST, FORMA_PAGAMENTO_DELETE_POST, CLIENTES_ALL_POST, PROFISSIONAIS_ALL_POST, PROFISSIONAL_DIAS_EXPEDIENTE_ALL_POST } from '../../../api/endpoints/geral.js'


const Details = ({ dataOSMotivoCancelamentoChoice, setIdOSMotivoCancelamento, idOSMotivoCancelamento, showModalVisualizarOSMotivoCancelamento, setShowModalVisualizarOSMotivoCancelamento, callback, cancelarOSMotivoCancelamento, setVisualizarOSMotivoCancelamento, carregando, error }) => {

    const dataRequest = useFetch();
    const { getToken, dataUser } = React.useContext(UserContex);
    const [dataOSMotivoCancelamento, setDataOSMotivoCancelamento] = React.useState([])

    const dataToDetails = () => {
        let obj = { hasEntrada: '', hasAcertoCaixa: '', hasAcertoBalcao: 'no', hasLimiteDeCredito: '', name: '', tipo: '', hasOperadorFinanceiro: '', id: '', cdCobrancaTipo: '', tpPagamento: '', hasEntrada: '', active: '', deleted_at: '', created_at: '', updated_at: '' }

        if (dataOSMotivoCancelamentoChoice) {

            let data = dataOSMotivoCancelamentoChoice

            if (data?.mensagem) {
                data = data?.mensagem
            }

            if (data?.data) {
                data = data?.data
            }

            if (data?.data) {
                data = data?.data
            }

            if (data.hasOwnProperty('motivo')) {
                obj.motivo = data.motivo;
            }

            if (data.hasOwnProperty('id')) {
                obj.id = data.id;
            }

            if (data.hasOwnProperty('created_at')) {
                obj.created_at = FORMAT_DATA_PT_BR(data.created_at);
            }

            if (data.hasOwnProperty('active')) {
                obj.active = data.active;
            }

        }

        return obj;
    }

    const dataFormatCancel = dataToDetails();

    if (error) {
        Swal.fire({
            icon: "error",
            title: "Oops...",
            text: error,
            footer: '',
            confirmButtonColor: "#07B201",
        });
    }

    return (

        <>
            <Row className="my-3">
                <Col xs="12" sm="12" md="12">
                    <span className="label_title_grup_forms">Dados básicos</span>
                </Col>
            </Row>

            {
                error && <Row className="my-3">
                    <Col xs="12" sm="12" md="12">
                        <AlertaDismissible title="Atenção:" message={error} variant={"danger"} />
                    </Col>
                </Row>
            }

            <Row className="my-3">
                <Col xs="12" sm="12" md="12" className={'mobile_card_report'} >
                    <Row className="my-3">
                        <Col xs="12">
                            <div className={`${estilos['card-detalhes']} p-4 rounded-4 shadow-sm border bg-white`} >
                                <h5 className="fw-bold mb-3 text-primary">{dataFormatCancel?.motivo}</h5>

                                <div className="mb-3">
                                    <strong className="text-muted">Código:</strong>
                                    <div>{dataFormatCancel?.id}</div>
                                </div>

                                <div className="mb-3">
                                    <strong className="text-muted">Motivo:</strong>
                                    <div>{dataFormatCancel?.motivo}</div>
                                </div>

                                <div className="mb-3">
                                    <strong className="text-muted">Criado em:</strong>
                                    <div>{dataFormatCancel?.created_at}</div>
                                </div>

                                <div>
                                    <strong className="text-muted">Está ativo?</strong>
                                    <div>{dataFormatCancel?.active === 'yes' ? 'Sim' : 'Não'}</div>
                                </div>
                            </div>
                        </Col>
                    </Row>

                </Col>

                <Col xs="12" sm="12" md="12" className={'default_card_report'}>
                    <div className="table-responsive">
                        <Table striped bordered hover size="sm" responsive={true}>
                            <tbody>
                                <tr>
                                    <th>Código</th>
                                    <td>{dataFormatCancel?.id}</td>
                                    <th>Motivo</th>
                                    <td>{dataFormatCancel?.motivo}</td>
                                </tr>
                                <tr>
                                    <th>Criação</th>
                                    <td>{dataFormatCancel?.created_at}</td>
                                    <th>Ativo</th>
                                    <td>{dataFormatCancel?.active == 'yes' ? 'Sim' : 'Não'}</td>
                                </tr>
                            </tbody>
                        </Table>
                    </div>
                </Col>
            </Row>
        </>
    )
}

export default Details;
