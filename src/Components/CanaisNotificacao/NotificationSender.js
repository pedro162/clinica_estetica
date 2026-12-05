import React from 'react';
import { useParams, Link } from 'react-router-dom';
import { Formik } from 'formik';
import { Row, Container } from 'react-bootstrap';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faPaperPlane } from '@fortawesome/free-solid-svg-icons';
import { NOTIFICATION_EMAIL_SAVE_POST, NOTIFICATION_WHATSAPP_SAVE_POST } from '../../api/endpoints/geral.js';
import Modal from '../Utils/Modal/index.js';
import Load from '../Utils/Load/index.js';
import Breadcrumbs from '../Helper/Breadcrumbs.js';
import { FormField, useRecord, useCrudSubmit } from '../Crud/index.js';
import useErrorAlert from '../../Hooks/useErrorAlert.js';
import { CLIENTES_ENDPOINTS } from '../Clientes/Routes/index.js';
import { telefoneDoTipo } from '../Clientes/constants.js';

const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

/** Configuração de cada canal (API: NotificationController@emailStore / @whatsAppStore). */
const CHANNELS = {
    email: {
        label: 'e-mail',
        save: NOTIFICATION_EMAIL_SAVE_POST,
        destinationLabel: 'E-mail do destinatário',
        destinationType: 'email',
        defaultDestination: (pessoa) => pessoa?.email ?? '',
        validateDestination: (value) => (EMAIL_REGEX.test(String(value).trim()) ? null : 'E-mail inválido'),
        hasSubject: true,
    },
    whatsapp: {
        label: 'WhatsApp',
        save: NOTIFICATION_WHATSAPP_SAVE_POST,
        destinationLabel: 'WhatsApp do destinatário',
        destinationType: 'tel',
        defaultDestination: (pessoa) => telefoneDoTipo(pessoa, 'celular') || telefoneDoTipo(pessoa, 'fixo'),
        validateDestination: (value) => (String(value).replace(/\D/g, '').length >= 10 ? null : 'Informe o número com DDD'),
        hasSubject: false,
    },
};

/**
 * Envio de notificação (e-mail ou WhatsApp) para um cliente.
 *
 *  - Como página: rota /nofiticacoes/<canal>/:id (asPage)
 *  - Como modal: <SendEmail idPessoa={id} noUseModal={false} setIdPessoa={fechar} />
 */
const NotificationSender = ({ channel, idPessoa, setIdPessoa, callback, noUseModal = true }) => {
    const config = CHANNELS[channel];
    const params = useParams();
    const pessoaId = Number(idPessoa) > 0 ? idPessoa : params?.id;
    const formikRef = React.useRef();
    const [sending, setSending] = React.useState(false);
    const { record: pessoa, loading, error } = useRecord(CLIENTES_ENDPOINTS.one, pessoaId);

    useErrorAlert(error);

    const close = () => setIdPessoa && setIdPessoa(null);

    const { submit } = useCrudSubmit({
        save: config.save,
        setCarregando: setSending,
        successMessage: 'Mensagem enviada',
        onSuccess: () => {
            callback && callback();
            if (noUseModal) formikRef.current && formikRef.current.resetForm();
            else close();
        },
    });

    const validate = (values) => {
        const errors = {};
        if (!String(values.target_contact_address).trim()) errors.target_contact_address = 'Obrigatório';
        else {
            const destinationError = config.validateDestination(values.target_contact_address);
            if (destinationError) errors.target_contact_address = destinationError;
        }
        if (!String(values.message).trim()) errors.message = 'Obrigatório';
        return errors;
    };

    const title = `Enviar ${config.label}${pessoa?.name ? ` para ${pessoa.name}` : ''}`;

    const form = (
        <Formik
            innerRef={formikRef}
            initialValues={{
                target_contact_address: config.defaultDestination(pessoa),
                title: config.hasSubject ? '' : 'Notificação',
                message: '',
            }}
            enableReinitialize={true}
            validate={validate}
            onSubmit={(values) => submit({
                ...values,
                title: values.title || 'Notificação',
                pessoa_id: pessoaId,
            })}
        >
            {({ handleSubmit }) => (
                <form onSubmit={handleSubmit} noValidate>
                    <Row>
                        <FormField
                            name="target_contact_address"
                            label={config.destinationLabel}
                            type={config.destinationType}
                            required
                            md={config.hasSubject ? 6 : 12}
                        />
                        {config.hasSubject && <FormField name="title" label="Assunto" maxLength={255} />}
                        <FormField name="message" label="Mensagem" type="textarea" rows={6} required autoFocus md={12} />
                    </Row>
                    {noUseModal && (
                        <button type="submit" className="btn btn-sm botao_success" disabled={sending}>
                            <FontAwesomeIcon icon={faPaperPlane} /> {sending ? 'Enviando...' : 'Enviar'}
                        </button>
                    )}
                </form>
            )}
        </Formik>
    );

    if (noUseModal) {
        return (
            <>
                <Breadcrumbs
                    items={[
                        { props: {}, label: <Link to={'/home/painel'}>Início</Link> },
                        { props: {}, label: <Link to={'/clientes/painel'}>Clientes</Link> },
                        { props: {}, label: `Enviar ${config.label}` },
                    ]}
                />
                <Container className="default_card_report px-4 py-4 mb-4">
                    <h5 className="mb-3">{title}</h5>
                    {loading ? <Load /> : form}
                </Container>
            </>
        );
    }

    return (
        <Modal
            show={true}
            title={title}
            size="lg"
            showHide={close}
            handleConcluir={() => formikRef.current && formikRef.current.handleSubmit()}
            labelCanelar="Fechar"
            propsConcluir={{ disabled: sending || loading }}
            labelConcluir={<><FontAwesomeIcon icon={faPaperPlane} /> {sending ? 'Enviando...' : 'Enviar'}</>}
        >
            {loading ? <Load /> : form}
        </Modal>
    );
};

export default NotificationSender;
