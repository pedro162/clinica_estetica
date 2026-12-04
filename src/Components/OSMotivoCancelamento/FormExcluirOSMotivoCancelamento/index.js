import React from 'react';
import { Col, Row, Table } from 'react-bootstrap';
import Modal from '../../Utils/Modal/index.js'
import useFetch from '../../../Hooks/useFetch.js';
import { UserContex } from '../../../Context/UserContex.js'
import Required from '../../FormControl/Required.js';
import Load from '../../Utils/Load/index.js'
import AlertaDismissible from '../../Utils/Alerta/AlertaDismissible.js'
import { FORMAT_DATA_PT_BR } from '../../../functions/index.js'
import Swal from 'sweetalert2'

import { TOKEN_POST, CLIENT_ID, CLIENT_SECRET, CONSULTA_SAVE_POST, CONSULTA_ALL_POST, MOTIVOS_CANCEL_OS_DELETE_POST, CLIENTES_ALL_POST, PROFISSIONAIS_ALL_POST, PROFISSIONAL_DIAS_EXPEDIENTE_ALL_POST } from '../../../api/endpoints/geral.js'
import Details from '../Visualizar/details.js';


const FormExcluirOSMotivoCancelamento = ({ dataOSMotivoCancelamentoChoice, setIdOSMotivoCancelamento, idOSMotivoCancelamento, showModalExcluirOSMotivoCancelamento, setShowModalExcluirOSMotivoCancelamento, callback, excluirOSMotivoCancelamento, setExcluirOSMotivoCancelamento, carregando }) => {

	const { data, error, request, loading } = useFetch();
	const dataRequest = useFetch();
	const { getToken, dataUser } = React.useContext(UserContex);
	const [dataOSMotivoCancelamento, setDataOSMotivoCancelamento] = React.useState([])

	const sendData = async ({
		ds_cancelamento
	}) => {

		const { url, options } = MOTIVOS_CANCEL_OS_DELETE_POST(idOSMotivoCancelamento, getToken());
		const { response, json } = await request(url, options);

		if (json && !error) {

			callback();
			setShowModalExcluirOSMotivoCancelamento();
			setExcluirOSMotivoCancelamento(false);
			setIdOSMotivoCancelamento(null);

			Swal.fire({
				icon: "success",
				title: "",
				text: 'Registrado com sucesso',
				footer: '',
				confirmButtonColor: "#07B201",
			});
		}
	}

	const dataToFormExcluirOSMotivoCancelamento = () => {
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

	const handleSubmit = () => {
		sendData({ ds_cancelamento: 'Desistiu' })
	}

	const dataFormatCancel = dataToFormExcluirOSMotivoCancelamento();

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
			<Modal handleConcluir={() => { handleSubmit(); }} title={' Excluir motivo de cancelamento'} size="lg" propsConcluir={{ 'disabled': loading }} labelConcluir={loading ? 'Salvando...' : 'Concluir'} dialogClassName={''} aria-labelledby={'aria-labelledby'} labelCanelar="Fechar" show={showModalExcluirOSMotivoCancelamento} showHide={() => { setShowModalExcluirOSMotivoCancelamento(); setExcluirOSMotivoCancelamento(false); setIdOSMotivoCancelamento(null); }}>
				{

					carregando && carregando == true
						?
						(<Load />)
						:
						(
							<>
								{
									error && <Row className="my-3">
										<Col xs="12" sm="12" md="12">
											<AlertaDismissible title="Atenção:" message={error} variant={"danger"} />
										</Col>
									</Row>
								}

								<Details
									{...dataOSMotivoCancelamentoChoice}
									dataOSMotivoCancelamentoChoice={dataOSMotivoCancelamentoChoice}
								/>

							</>

						)

				}

			</Modal>
		</>
	)
}

export default FormExcluirOSMotivoCancelamento;
