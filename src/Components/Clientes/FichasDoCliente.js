import React from 'react';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faPlus } from '@fortawesome/free-solid-svg-icons';
import useFetch from '../../Hooks/useFetch.js';
import useErrorAlert from '../../Hooks/useErrorAlert.js';
import { UserContex } from '../../Context/UserContex.js';
import { getList, getRecord } from '../../functions/apiData.js';
import Modal from '../Utils/Modal/index.js';
import Load from '../Utils/Load/index.js';
import ClientesFichas from '../ClientesFichas/index.js';
import CadastrarFicha from '../ClientesFichas/Cadastrar/index.js';
import AtualizarFicha from '../ClientesFichas/Atualizar/index.js';
import VisualizarFicha from '../ClientesFichas/Visualizar/index.js';
import { CLIENTES_FICHAS_ENDPOINTS } from '../ClientesFichas/Routes/index.js';

/**
 * "Visualizar ficha" a partir do cadastro do cliente:
 *  - uma ficha: abre direto a visualização (imprimir, baixar PDF, enviar);
 *  - várias: lista as fichas do cliente;
 *  - nenhuma: oferece cadastrar uma nova.
 */
const FichasDoCliente = ({ cliente, onClose }) => {
    const { getToken, dataUser } = React.useContext(UserContex);
    const { request, error } = useFetch();
    const canEdit = dataUser?.type !== 'external';
    const [fichas, setFichas] = React.useState(null);
    const [view, setView] = React.useState(null); // { type: 'ver' | 'editar' | 'nova', id? }

    useErrorAlert(error);

    React.useEffect(() => {
        let active = true;
        const load = async () => {
            const { url, options } = CLIENTES_FICHAS_ENDPOINTS.all({ pessoa_id: cliente.id, ordem: 'id-desc', limite: 2 }, getToken());
            const { json, error: loadError } = await request(url, options);
            if (!active) return;
            if (loadError) {
                onClose();
                return;
            }
            const lista = getList(json);
            setFichas(lista);
            if (lista.length === 1) setView({ type: 'ver', id: lista[0].id });
        };
        load();
        return () => { active = false; };
        // eslint-disable-next-line react-hooks/exhaustive-deps
    }, [cliente.id]);

    const titulo = `Fichas de ${cliente.name ?? 'cliente'}`;

    if (view?.type === 'ver') {
        return (
            <VisualizarFicha
                id={view.id}
                onClose={onClose}
                onEdit={canEdit ? (id) => setView({ type: 'editar', id }) : undefined}
            />
        );
    }

    if (view?.type === 'editar') {
        return <AtualizarFicha id={view.id} onClose={() => setView({ type: 'ver', id: view.id })} />;
    }

    if (view?.type === 'nova') {
        return (
            <CadastrarFicha
                initialValues={{ pessoa_id: cliente.id }}
                onSaved={(json) => {
                    const id = getRecord(json)?.id;
                    if (id) setView({ type: 'ver', id, saved: true });
                }}
                onClose={() => setView((prev) => (prev?.saved ? prev : null))}
            />
        );
    }

    const novaFicha = canEdit ? [{
        label: 'Nova ficha',
        icon: <FontAwesomeIcon icon={faPlus} />,
        acao: () => setView({ type: 'nova' }),
        propsAcoes: { variant: 'primary', size: 'sm' },
    }] : [];

    return (
        <Modal show={true} size="xl" title={titulo} showHide={onClose} noBtnConcluir={true} labelCanelar="Fechar" bottomButtons={fichas?.length === 0 ? novaFicha : []}>
            {fichas === null && <Load />}
            {fichas?.length === 0 && (
                <div className="sb-empty py-4">
                    <span className="sb-empty-title">Nenhuma ficha cadastrada</span>
                    <span>{canEdit ? 'Clique em “Nova ficha” para preencher a primeira ficha deste cliente.' : 'Este cliente ainda não possui fichas.'}</span>
                </div>
            )}
            {fichas?.length > 1 && <ClientesFichas defaultFilters={{ pessoa_id: cliente.id }} />}
        </Modal>
    );
};

export default FichasDoCliente;
