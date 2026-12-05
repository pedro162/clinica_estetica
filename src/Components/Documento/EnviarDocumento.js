import React from 'react';
import { Formik } from 'formik';
import { Row, Col, ButtonGroup, Button, InputGroup, Form } from 'react-bootstrap';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faEnvelope, faLink, faPaperPlane, faCopy, faCommentDots } from '@fortawesome/free-solid-svg-icons';
import Modal from '../Utils/Modal/index.js';
import useFetch from '../../Hooks/useFetch.js';
import { UserContex } from '../../Context/UserContex.js';
import { getRecord } from '../../functions/apiData.js';
import { notifySuccess, notifyError } from '../../functions/notify.js';
import { FormField } from '../Crud/index.js';
import { DOCUMENTOS_ENDPOINTS } from './routes.js';
import { contatosDaPessoa, mensagemPadrao, textoWhatsApp, whatsAppUrl, onlyDigits, formatValidade } from './share.js';

const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

const CANAIS = [
    { value: 'whatsapp', label: 'WhatsApp', icon: faCommentDots },
    { value: 'email', label: 'E-mail', icon: faEnvelope },
    { value: 'link', label: 'Copiar link', icon: faLink },
];

const VALIDADE_OPTIONS = [
    { label: '1 dia', value: 1 },
    { label: '3 dias', value: 3 },
    { label: '7 dias', value: 7 },
    { label: '15 dias', value: 15 },
    { label: '30 dias', value: 30 },
];

const validate = (values) => {
    const errors = {};
    if (values.canal === 'email') {
        if (!EMAIL_REGEX.test(String(values.email).trim())) errors.email = 'Informe um e-mail válido';
        if (!String(values.assunto).trim()) errors.assunto = 'Obrigatório';
    }
    if (values.canal === 'whatsapp' && onlyDigits(values.whatsapp).length < 10) {
        errors.whatsapp = 'Informe o número com DDD';
    }
    if (values.canal !== 'link' && String(values.mensagem).length > 5000) errors.mensagem = 'Máximo de 5000 caracteres';
    return errors;
};

/**
 * Envio de um documento por WhatsApp, e-mail ou link.
 *
 * O servidor guarda o documento e gera um link com validade:
 *  - E-mail: enviado pelo servidor (mensagem + link + documento anexado).
 *  - WhatsApp: abre a conversa (wa.me) com a mensagem e o link; basta clicar em enviar.
 *  - Link: mostra o link para copiar e colar onde quiser.
 *
 * share: { tipo, referencia, referencia_id, pessoa, titulo, aviso? }
 * getHtml(): HTML do documento (renderDocumentHtml)
 */
const EnviarDocumento = ({ share, getHtml, onClose }) => {
    const { getToken } = React.useContext(UserContex);
    const { request, loading } = useFetch();
    const formikRef = React.useRef();
    const [link, setLink] = React.useState(null); // { url, expires_at }
    const contatos = contatosDaPessoa(share.pessoa);
    const canalInicial = contatos.whatsapp || !contatos.email ? 'whatsapp' : 'email';
    const [canal, setCanal] = React.useState(canalInicial);

    const compartilhar = async (values, canal, destino) => {
        const payload = {
            tipo: share.tipo,
            referencia: share.referencia ?? null,
            referencia_id: share.referencia_id ?? null,
            pessoa_id: share.pessoa?.id ?? null,
            titulo: share.titulo,
            html: getHtml(),
            canal,
            destino: destino ?? null,
            assunto: values.assunto,
            mensagem: values.mensagem,
            dias_validade: Number(values.dias_validade) || 7,
        };
        const { url, options } = DOCUMENTOS_ENDPOINTS.compartilhar(payload, getToken());
        const { json, error } = await request(url, options);
        if (error) {
            notifyError(error);
            return null;
        }
        return getRecord(json);
    };

    const onSubmit = async (values) => {
        if (values.canal === 'whatsapp') {
            // Abre a aba já no clique (senão o navegador bloqueia o pop-up após a requisição).
            const janela = window.open('', '_blank');
            const result = await compartilhar(values, 'whatsapp', values.whatsapp);
            if (!result?.url) {
                if (janela) janela.close();
                return;
            }
            const destinoUrl = whatsAppUrl(values.whatsapp, textoWhatsApp({ mensagem: values.mensagem, url: result.url, expiresAt: result.expires_at }));
            if (janela) janela.location.href = destinoUrl;
            else window.location.assign(destinoUrl);
            onClose();
            return;
        }

        if (values.canal === 'email') {
            const result = await compartilhar(values, 'email', String(values.email).trim());
            if (!result) return;
            notifySuccess(`E-mail enviado para ${result.destino ?? values.email}.`);
            onClose();
            return;
        }

        const result = await compartilhar(values, 'link', null);
        if (result?.url) setLink(result);
    };

    const copiar = async () => {
        try {
            await navigator.clipboard.writeText(link.url);
            notifySuccess('Link copiado.');
        } catch (e) {
            notifyError('Não foi possível copiar. Selecione o link e copie manualmente.');
        }
    };

    const labelEnviar = { whatsapp: 'Abrir WhatsApp', email: 'Enviar e-mail', link: 'Gerar link' };

    return (
        <Modal
            show={true}
            title={`Enviar: ${share.titulo}`}
            showHide={onClose}
            labelCanelar="Fechar"
            handleConcluir={() => formikRef.current && formikRef.current.handleSubmit()}
            propsConcluir={{ disabled: loading }}
            labelConcluir={<><FontAwesomeIcon icon={faPaperPlane} /> {loading ? 'Enviando...' : labelEnviar[canal]}</>}
        >
            {share.aviso && <div className="alert alert-warning py-2">{share.aviso}</div>}

            <Formik
                innerRef={formikRef}
                initialValues={{
                    canal: canalInicial,
                    whatsapp: contatos.whatsapp,
                    email: contatos.email,
                    assunto: `${share.titulo} - ${share.empresa ?? ''}`.replace(/ - $/, ''),
                    mensagem: mensagemPadrao({ pessoa: share.pessoa, titulo: share.titulo }),
                    dias_validade: 7,
                }}
                validate={validate}
                onSubmit={onSubmit}
            >
                {({ handleSubmit, values, setFieldValue }) => (
                    <form onSubmit={handleSubmit} noValidate>
                        <ButtonGroup className="w-100 mb-3" aria-label="Canal de envio">
                            {CANAIS.map((opcao) => (
                                <Button
                                    key={opcao.value}
                                    size="sm"
                                    variant={values.canal === opcao.value ? 'primary' : 'outline-primary'}
                                    aria-pressed={values.canal === opcao.value}
                                    onClick={() => { setFieldValue('canal', opcao.value); setCanal(opcao.value); setLink(null); }}
                                >
                                    <FontAwesomeIcon icon={opcao.icon} /> {opcao.label}
                                </Button>
                            ))}
                        </ButtonGroup>

                        <Row>
                            {values.canal === 'whatsapp' && (
                                <FormField name="whatsapp" label="WhatsApp do destinatário" type="phone" required md={8} />
                            )}
                            {values.canal === 'email' && (
                                <>
                                    <FormField name="email" label="E-mail do destinatário" type="email" required md={8} />
                                    <FormField name="assunto" label="Assunto" required maxLength={255} md={12} />
                                </>
                            )}
                            <FormField
                                name="dias_validade"
                                label="Link válido por"
                                type="select"
                                options={VALIDADE_OPTIONS}
                                md={values.canal === 'link' ? 12 : 4}
                            />
                            {values.canal !== 'link' && (
                                <FormField name="mensagem" label="Mensagem" type="textarea" rows={4} md={12} />
                            )}
                        </Row>

                        <Form.Text muted>
                            {values.canal === 'whatsapp' && 'O WhatsApp abre numa nova aba com a mensagem e o link do documento; confira e clique em enviar.'}
                            {values.canal === 'email' && 'O e-mail sai pelo servidor da clínica, com o link e o documento anexado.'}
                            {values.canal === 'link' && 'Gera um link do documento para copiar e colar onde quiser.'}
                            {' '}Quem tiver o link consegue abrir o documento até ele expirar.
                        </Form.Text>

                        {link && (
                            <Col xs={12} className="mt-3">
                                <InputGroup size="sm">
                                    <Form.Control readOnly value={link.url} onFocus={(ev) => ev.target.select()} aria-label="Link do documento" />
                                    <Button variant="outline-secondary" onClick={copiar}><FontAwesomeIcon icon={faCopy} /> Copiar</Button>
                                </InputGroup>
                                <Form.Text muted>Válido até {formatValidade(link.expires_at)}.</Form.Text>
                            </Col>
                        )}
                    </form>
                )}
            </Formik>
        </Modal>
    );
};

export default EnviarDocumento;
