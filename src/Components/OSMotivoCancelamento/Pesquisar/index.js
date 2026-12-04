import React from 'react';
import useFetch from '../../../Hooks/useFetch.js';
import { TOKEN_POST, CLIENT_ID, CLIENT_SECRET, MOTIVOS_CANCEL_OS_ALL_POST_ONE_GET } from '../../../api/endpoints/geral.js'
import { UserContex } from '../../../Context/UserContex.js'

const Pesquisar = ({ idOSMotivoCancelamento, setDataOSMotivoCancelamento, setCarregandoDadosOSMotivoCancelamento }) => {
	const { getToken, dataUser } = React.useContext(UserContex);

	const { data, error, request, loading } = useFetch();
	setCarregandoDadosOSMotivoCancelamento(loading)
	React.useEffect(() => {

		const getOSMotivoCancelamento = async () => {
			if (idOSMotivoCancelamento > 0) {
				const { url, options } = MOTIVOS_CANCEL_OS_ALL_POST_ONE_GET(idOSMotivoCancelamento, getToken());
				const { response, json } = await request(url, options);
				if (json) {

					setDataOSMotivoCancelamento(json)

				} else {
					setDataOSMotivoCancelamento([])
				}
			}
		}

		getOSMotivoCancelamento();

	}, [idOSMotivoCancelamento])

	return (
		<>

		</>
	)
}

export default Pesquisar;