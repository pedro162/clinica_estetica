import React from 'react';
import useFetch from '../../../Hooks/useFetch.js';
import { TOKEN_POST, CLIENT_ID, CLIENT_SECRET, MOTIVOS_CANCEL_OS_ONE_GET, GRUPOS_ALL_POST } from '../../../api/endpoints/geral.js'
import { UserContex } from '../../../Context/UserContex.js'
import FormExcluirOSMotivoCancelamento from '../FormExcluirOSMotivoCancelamento/index.js'
import Pesquisar from '../Pesquisar/index.js'
import Modal from '../../Utils/Modal/index.js'
import Load from '../../Utils/Load/index.js'
import { Col, Row } from 'react-bootstrap';
import Swal from 'sweetalert2'

const Excluir = ({ idOSMotivoCancelamento, setIdOSMotivoCancelamento, callback, cancelarOSMotivoCancelamento, setExcluirOSMotivoCancelamento }) => {
	const [showModalExcluirOSMotivoCancelamento, setShowModalExcluirOSMotivoCancelamento] = React.useState(false)
	const [dataOSMotivoCancelamento, setDataOSMotivoCancelamento] = React.useState(null)
	const { getToken, dataUser } = React.useContext(UserContex);
	const { data, error, request, loading } = useFetch();

	React.useEffect(() => {

		const getOSMotivoCancelamento = async () => {
			if (idOSMotivoCancelamento > 0) {
				const { url, options } = MOTIVOS_CANCEL_OS_ONE_GET(idOSMotivoCancelamento, getToken());
				const { response, json } = await request(url, options);

				if (json) {
					setDataOSMotivoCancelamento(json)
					setShowModalExcluirOSMotivoCancelamento(true)
				} else {
					setDataOSMotivoCancelamento([])
				}
			}
		}

		getOSMotivoCancelamento();

	}, [idOSMotivoCancelamento])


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
			{!dataOSMotivoCancelamento &&
				<Modal noBtnExcluir={true} noBtnConcluir={true} handleConcluir={() => null} title={'Excluir OSMotivoCancelamento'} size="xs" propsConcluir={{}} labelConcluir={''} dialogClassName={''} aria-labelledby={'aria-labelledby'} labelCanelar="" show={setShowModalExcluirOSMotivoCancelamento} showHide={() => { setShowModalExcluirOSMotivoCancelamento(); }}>
					<Load />
				</Modal>
			}

			{dataOSMotivoCancelamento &&
				<FormExcluirOSMotivoCancelamento setIdOSMotivoCancelamento={setIdOSMotivoCancelamento} idOSMotivoCancelamento={idOSMotivoCancelamento} carregando={false} dataOSMotivoCancelamentoChoice={dataOSMotivoCancelamento} setExcluirOSMotivoCancelamento={setExcluirOSMotivoCancelamento} cancelarOSMotivoCancelamento={cancelarOSMotivoCancelamento} showModalExcluirOSMotivoCancelamento={showModalExcluirOSMotivoCancelamento} setShowModalExcluirOSMotivoCancelamento={setShowModalExcluirOSMotivoCancelamento} callback={callback} />
			}
		</>
	)
}

export default Excluir;