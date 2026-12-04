import React, { forwardRef, useImperativeHandle } from 'react';
import { Formik, ErrorMessage, Field } from 'formik';
import FormControlInput from '../../FormControl/index.js'
import FormControlSelect from '../../FormControl/Select.js'
import { Col, Row } from 'react-bootstrap';
import Button from '../../FormControl/Button.js';
import estilos from './FormOSMotivoCancelamento.module.css'
import useFetch from '../../../Hooks/useFetch.js';
import { UserContex } from '../../../Context/UserContex.js'
import Swal from 'sweetalert2'
import AlertaDismissible from '../../Utils/Alerta/AlertaDismissible.js'
import { TOKEN_POST, CLIENT_ID, CLIENT_SECRET, FILIAIS_ALL_POST, MOTIVOS_CANCEL_OS_UPDATE_POST, MOTIVOS_CANCEL_OS_SAVE_POST, OPERADOR_FINANCEIROALL_POST, PLANO_PAGAMENTOALL_POST } from '../../../api/endpoints/geral.js'

const OSMotivoCancelamento = forwardRef(({
	name,
	setname,
	tipo,
	setTipo,
	hasOperadorFinanceiro,
	setVrMinimo,
	id,
	setVrMaximo,
	cdCobrancaTipo,
	setcdCobrancaTipo,
	tpPagamento,
	setAceitaTransferencia,
	hasEntrada,
	setVrSaldoInicial,
	carregando,
	setAtualizarOSMotivoCancelamento,
	callback,
	setShowModalCriarOSMotivoCancelamento,
	showModalCriarOSMotivoCancelamento,
	idOSMotivoCancelamento,
	setIdOSMotivoCancelamento,
	dataOSMotivoCancelamentoChoice,
	atualizarOSMotivoCancelamento,
	setCarregando,
	...props
}, ref) => {

	const { data, error, request, loading } = useFetch();
	const dataRequest = useFetch();
	const { getToken, dataUser } = React.useContext(UserContex);

	const formikRef = React.useRef();

	const sendData = async ({
		...params
	}) => {
		const data = {
			...params,
		}

		setCarregando && setCarregando(true);

		let data_config = idOSMotivoCancelamento && idOSMotivoCancelamento > 0
			? MOTIVOS_CANCEL_OS_UPDATE_POST(idOSMotivoCancelamento, data, getToken())
			: MOTIVOS_CANCEL_OS_SAVE_POST(data, getToken());

		const { url, options } = data_config;
		const { response, json } = await request(url, options);

		if (!error) {
			callback && callback();
			setShowModalCriarOSMotivoCancelamento && setShowModalCriarOSMotivoCancelamento();
			setAtualizarOSMotivoCancelamento && setAtualizarOSMotivoCancelamento(false);
			setIdOSMotivoCancelamento && setIdOSMotivoCancelamento(null);

			Swal.fire({
				icon: "success",
				title: "",
				text: 'Registrado com sucesso',
				footer: '',
				confirmButtonColor: "#07B201",
			});
		}

		setCarregando && setCarregando(false);
	}

	const validate = (values) => {
		const errors = {};

		if (!values.motivo) errors.motivo = 'Obrigatório';

		return errors;
	};

	useImperativeHandle(ref, () => ({
		submitForm: () => {
			formikRef.current.handleSubmit();
		},
	}));

	React.useRef(() => {
		setCarregando(loading)
	}, [loading, setCarregando]);

	const dataToOSMotivoCancelamento = () => {
		let obj = { motivo: '', id: '', active: '', deleted_at: '', created_at: '', updated_at: '' }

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

		}

		return obj;
	}

	if (error) {
		Swal.fire({
			icon: "error",
			title: "Oops...",
			text: error,
			footer: '',
			confirmButtonColor: "#07B201",
			//width:'20rem',
		});
	}

	return (

		<>
			<Formik
				innerRef={formikRef}
				initialValues={dataToOSMotivoCancelamento()}
				enableReinitialize={true}
				validate={validate}
				onSubmit={async (values, { setSubmitting }) => {
					await sendData({ ...values });
				}}

			>
				{
					(
						{
							values,
							errors,
							touched,
							handleChange,
							handleBlur,
							handleSubmit,
							isSubmitting
						}
					) => (

						<form onSubmit={handleSubmit} id="formOSMotivoCancelamento" >
							<Row className="my-3">
								<Col xs="12" sm="12" md="12">
									<span className="label_title_grup_forms" >Dados básicos</span>
								</Col>
							</Row>
							{
								error && <Row className="my-3">
									<Col xs="12" sm="12" md="12">
										<AlertaDismissible title="Atenção:" message={error} variant={"danger"} />
									</Col>
								</Row>
							}
							<Row className="mb-3">
								<Col xs="12" sm="12" md="12">
									<Field
										data={
											{
												hasLabel: true,
												contentLabel: 'Motivo *',
												atributsFormLabel: {

												},
												atributsFormControl: {
													tipo: 'text',
													name: 'motivo',
													placeholder: '',
													id: 'motivo',
													onChange: handleChange,
													onBlur: handleBlur,
													value: values.motivo,
													className: `${estilos.input}`,
													size: "sm"
												},
												atributsContainer: {
													className: ''
												}
											}
										}

										component={FormControlInput}
									></Field>
									<ErrorMessage className="alerta_error_form_label" name="motivo" component="div" />
								</Col>
							</Row>
						</form>
					)
				}
			</Formik>
		</>
	)
})

export default OSMotivoCancelamento;