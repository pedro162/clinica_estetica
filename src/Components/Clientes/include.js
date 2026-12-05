import React from 'react';
import { CrudList } from '../Crud/index.js';
import Modal from '../Utils/Modal/index.js';
import Agenda from '../Agenda/index.js';
import Consulta from '../Consulta/index.js';
import CadastrarConsulta from '../Consulta/Cadastrar/index.js';
import CadastrarFicha from '../ClientesFichas/Cadastrar/index.js';
import SendWhatsApp from '../CanaisNotificacao/WhatsApp/index.js';
import SendEmail from '../CanaisNotificacao/Email/index.js';
import Ficha from './Ficha/index.js';
import { formatDocumento, sexoLabel } from './constants.js';
import { UserContex } from '../../Context/UserContex.js';
import Atualizar from './Atualizar/index.js';
import Visualizar from './Visualizar/index.js';

const COLUMNS = [
    { label: 'Código', key: 'id', mobile: false },
    { label: 'Nome', key: 'name', mobile: false },
    { label: 'Sobrenome', key: 'name_opcional' },
    { label: 'CPF / CNPJ', render: (row) => formatDocumento(row.documento) },
    { label: 'Sexo', render: (row) => sexoLabel(row.sexo), mobile: false },
    { label: 'E-mail', key: 'email' },
];

/**
 * Listagem + modais de ação.
 * `list` é o retorno de useCrudList() do componente pai.
 */
const Include = ({ list, ignoreTableActions, onSelect }) => {
    const { dataUser } = React.useContext(UserContex);
    const [action, setAction] = React.useState(null); // { type, id }

    const canEdit = dataUser?.type !== 'external';
    const close = () => setAction(null);

    const getActions = (row) => [
        canEdit && { label: 'Editar', acao: () => setAction({ type: 'editar', id: row.id }) },
        { label: 'Visualizar', acao: () => setAction({ type: 'visualizar', id: row.id }) },
        { label: 'Novo atendimento', acao: () => setAction({ type: 'novo_atendimento', id: row.id, row }) },
        { label: 'Histórico de atendimentos', acao: () => setAction({ type: 'atendimentos', id: row.id, row }) },
        { label: 'Calendário da agenda', acao: () => setAction({ type: 'agenda', id: row.id, row }) },
        canEdit && { label: 'Nova ficha', acao: () => setAction({ type: 'nova_ficha', id: row.id, row }) },
        { label: 'Visualizar ficha', acao: () => setAction({ type: 'ficha', id: row.id, row }) },
        { label: 'Enviar WhatsApp', acao: () => setAction({ type: 'whatsapp', id: row.id, row }) },
        { label: 'Enviar e-mail', acao: () => setAction({ type: 'email', id: row.id, row }) },
    ].filter(Boolean);

    return (
        <>
            <CrudList
                columns={COLUMNS}
                list={list}
                getActions={getActions}
                mobileTitle={(row) => `${row.id} - ${row.name}`}
                ignoreTableActions={ignoreTableActions}
                onSelect={onSelect}
            />

            {action?.type === 'editar' && <Atualizar id={action.id} onClose={close} onSaved={list.reload} />}
            
            {action?.type === 'visualizar' && <Visualizar id={action.id} onClose={close} />}
            {action?.type === 'novo_atendimento' && (
                <CadastrarConsulta initialValues={{ pessoa_id: action.id, name_atendido: action.row.name ?? '' }} onClose={close} />
            )}
            {action?.type === 'atendimentos' && (
                <Modal show={true} size="xl" title={`Atendimentos de ${action.row.name}`} showHide={close} noBtnConcluir={true} labelCanelar="Fechar">
                    <Consulta defaultFilters={{ pessoa_id: action.id }} />
                </Modal>
            )}
            {action?.type === 'agenda' && (
                <Modal show={true} size="xl" title="Calendário da agenda" showHide={close} noBtnConcluir={true} labelCanelar="Fechar">
                    <Agenda defaultFilters={{ pessoa_id: action.id }} />
                </Modal>
            )}
            {action?.type === 'nova_ficha' && (
                <CadastrarFicha initialValues={{ pessoa_id: action.id }} onClose={close} />
            )}
            {action?.type === 'ficha' && (
                <Ficha idCliente={action.id} setIdcliente={close} setFicha={close} callback={close} />
            )}
            {action?.type === 'whatsapp' && (
                <SendWhatsApp noUseModal={false} idPessoa={action.id} setIdPessoa={close} callback={close} />
            )}
            {action?.type === 'email' && (
                <SendEmail noUseModal={false} idPessoa={action.id} setIdPessoa={close} callback={close} />
            )}
        </>
    );
};

export default Include;
