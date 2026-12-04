import React from 'react';
import useFetch from '../../../Hooks/useFetch.js';
import { TOKEN_POST, CLIENT_ID, CLIENT_SECRET, MOTIVOS_CANCEL_OS_ONE_GET, GRUPOS_ALL_POST } from '../../../api/endpoints/geral.js'
import { UserContex } from '../../../Context/UserContex.js'
import AtualizarForm from '../FormOSMotivoCancelamento/index.js'
import Modal from '../../Utils/Modal/index.js'
import Load from '../../Utils/Load/index.js'
import { Col, Row } from 'react-bootstrap';
import AlertaDismissible from '../../Utils/Alerta/AlertaDismissible.js'
import Swal from 'sweetalert2'
import { faHome, faSearch, faPlus, faCheck } from "@fortawesome/free-solid-svg-icons";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";

const Atualizar = ({ idOSMotivoCancelamento, setIdOSMotivoCancelamento, callback, atualizarOSMotivoCancelamento, setAtualizarOSMotivoCancelamento }) => {

	const [showModalAtualizarOSMotivoCancelamento, setShowModalOSMotivoCancelamento] = React.useState(false)
	const [carregando, setCarregando] = React.useState(false)
	const [dataOSMotivoCancelamento, setDataOSMotivoCancelamento] = React.useState(null)
	const [dataGrupo, setDataGrupo] = React.useState(null)
	const { getToken, dataUser } = React.useContext(UserContex);
	const [erroValidacao, setErroValidacao] = React.useState(null)
	const [showModalErro, setShowModalErro] = React.useState(false)
	const [sendForm, setSendForm] = React.useState(false)

	const { data, error, request, loading } = useFetch();
	const formRef = React.useRef();

	React.useEffect(() => {

		const getOSMotivoCancelamento = async () => {
			if (idOSMotivoCancelamento > 0) {
				const { url, options } = MOTIVOS_CANCEL_OS_ONE_GET(idOSMotivoCancelamento, getToken());
				const { response, json } = await request(url, options);

				if (json) {
					setDataOSMotivoCancelamento(json)
				} else {
					setDataOSMotivoCancelamento([])
					setAtualizarOSMotivoCancelamento(false)
					setIdOSMotivoCancelamento(null)
				}
			}
		}

		getOSMotivoCancelamento();

	}, [idOSMotivoCancelamento])

	const handleConclude = () => {
		if (formRef.current) {
			formRef.current.submitForm();
		}
	};

	const FormModal = () => {
		return (
			<Row>
				<Col>
					<AtualizarForm
						{...data}
						setDataOSMotivoCancelamento={setDataOSMotivoCancelamento}
						setIdOSMotivoCancelamento={setIdOSMotivoCancelamento}
						idOSMotivoCancelamento={idOSMotivoCancelamento}
						carregando={carregando}
						dataOSMotivoCancelamentoChoice={dataOSMotivoCancelamento}
						setAtualizarOSMotivoCancelamento={setAtualizarOSMotivoCancelamento}
						atualizarOSMotivoCancelamento={atualizarOSMotivoCancelamento}
						showModalCriarOSMotivoCancelamento={showModalAtualizarOSMotivoCancelamento}
						setShowModalCriarOSMotivoCancelamento={setShowModalOSMotivoCancelamento}
						callback={callback}
						setSendForm={setSendForm}
						sendForm={sendForm}
						ref={formRef}
						setCarregando={setCarregando}
					/>
				</Col>
			</Row>
		)
	}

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
			{!dataOSMotivoCancelamento &&
				<Modal noBtnCancelar={true} noBtnConcluir={true} handleConcluir={() => null} title={'Atualizar motivo de cancelamento'} size="xs" propsConcluir={{}} labelConcluir={''} dialogClassName={''} aria-labelledby={'aria-labelledby'} labelCanelar="" show={true} showHide={() => { setShowModalOSMotivoCancelamento(); }}>
					<Load />
				</Modal>
			}

			{dataOSMotivoCancelamento &&
				<Modal
					handleConcluir={() => { handleConclude(); }}
					children={<FormModal />}
					title={'Atualizar motivo de cancelamento'}
					size="lg"
					dialogClassName={''}
					aria-labelledby={'aria-labelledby'}
					labelCanelar="Fechar"
					show={showModalAtualizarOSMotivoCancelamento}
					showHide={() => { setShowModalOSMotivoCancelamento(false); setAtualizarOSMotivoCancelamento(false); setIdOSMotivoCancelamento(null) }}
					propsConcluir={{ 'disabled': carregando }}
					labelConcluir={carregando ? <><FontAwesomeIcon icon={faCheck} /> Salvando...</> : <><FontAwesomeIcon icon={faCheck} /> Concluir </>}
				/>
			}

		</>
	)
}

export default Atualizar;