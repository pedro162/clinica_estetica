import React, { forwardRef, useImperativeHandle } from 'react';
import { Formik, useFormikContext } from 'formik';
import { Row, Col, Form, Button } from 'react-bootstrap';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faSyncAlt } from '@fortawesome/free-solid-svg-icons';
import { FormField, LookupField, useCrudSubmit, useRecord, estilosCrud } from '../../Crud/index.js';
import { CLIENTES_ALL_POST, PROFISSIONAIS_ALL_POST } from '../../../api/endpoints/geral.js';
import Clientes from '../../Clientes/index.js';
import Profissionais from '../../Profissionais/index.js';
import { CLIENTES_ENDPOINTS } from '../../Clientes/Routes/index.js';
import { PROFISSIONAIS_ENDPOINTS } from '../../Profissionais/Routes/index.js';
import { toISODate, today } from '../../Agenda/dateUtils.js';
import { ATESTADOS_ENDPOINTS } from '../Routes/index.js';
import { TIPO_ATESTADO_OPTIONS, PARENTESCO_OPTIONS, gerarTextoAtestado, registroDoProfissional } from '../constants.js';

const isBlank = (value) => String(value ?? '').trim() === '';
const toTime = (value) => (value ? String(value).slice(0, 5) : '');
const toDate = (value) => (value ? String(value).slice(0, 10) : '');
const CID_REGEX = /^[A-Za-z][0-9]{2}(\.?[0-9A-Za-z]{1,2})?$/;

export const toInitialValues = (record, initialValues = {}) => ({
    pessoa_id: record?.pessoa_id ?? '',
    profissional_id: record?.profissional_id ?? '',
    atendimento_id: record?.atendimento_id ?? '',
    tipo: record?.tipo ?? 'comparecimento',
    dt_atendimento: toDate(record?.dt_atendimento) || toISODate(today()),
    hr_inicio: toTime(record?.hr_inicio),
    hr_fim: toTime(record?.hr_fim),
    dias_afastamento: record?.dias_afastamento ?? '',
    dt_inicio_afastamento: toDate(record?.dt_inicio_afastamento),
    cid: record?.cid ?? '',
    exibir_cid: record?.exibir_cid ?? 'no',
    acompanhante_nome: record?.acompanhante_nome ?? '',
    acompanhante_documento: record?.acompanhante_documento ?? '',
    acompanhante_parentesco: record?.acompanhante_parentesco ?? '',
    texto: record?.texto ?? '',
    registro_profissional: record?.registro_profissional ?? '',
    local_emissao: record?.local_emissao ?? '',
    ...initialValues,
});

/** Regras alinhadas com AtestadoController::validated da API. */
export const validate = (values) => {
    const errors = {};
    if (isBlank(values.pessoa_id)) errors.pessoa_id = 'Obrigatório';
    if (isBlank(values.tipo)) errors.tipo = 'Obrigatório';
    if (isBlank(values.dt_atendimento)) errors.dt_atendimento = 'Obrigatório';
    if (values.hr_inicio && values.hr_fim && values.hr_fim <= values.hr_inicio) errors.hr_fim = 'Deve ser posterior à entrada';
    if (values.tipo === 'afastamento') {
        const dias = Number(values.dias_afastamento);
        if (!Number.isInteger(dias) || dias < 1 || dias > 365) errors.dias_afastamento = 'De 1 a 365 dias';
        if (isBlank(values.dt_inicio_afastamento)) errors.dt_inicio_afastamento = 'Obrigatório';
    }
    if (values.tipo === 'acompanhante' && isBlank(values.acompanhante_nome)) errors.acompanhante_nome = 'Obrigatório';
    if (!isBlank(values.cid) && !CID_REGEX.test(String(values.cid).trim())) errors.cid = 'CID inválido (ex.: L70.0)';
    const texto = String(values.texto ?? '').trim();
    if (texto.length < 10) errors.texto = 'Informe o texto do atestado';
    else if (texto.length > 5000) errors.texto = 'Máximo de 5000 caracteres';
    return errors;
};

/** Vazios vão como null; campos que não se aplicam ao tipo são limpos pela API. */
export const toPayload = (values) => {
    const payload = {};
    Object.entries(values).forEach(([key, value]) => {
        payload[key] = isBlank(value) ? null : (typeof value === 'string' ? value.trim() : value);
    });
    payload.dias_afastamento = payload.dias_afastamento === null ? null : Number(payload.dias_afastamento);
    payload.cid = payload.cid ? payload.cid.toUpperCase() : null;
    payload.exibir_cid = payload.cid && values.exibir_cid === 'yes' ? 'yes' : 'no';
    return payload;
};

/**
 * Mantém o texto padrão e o registro do carimbo atualizados enquanto o usuário
 * não os editar manualmente.
 */
const AutoPreenchimento = ({ textoManual, registroManual, regenerar }) => {
    const { values, setFieldValue } = useFormikContext();
    const { record: pessoa } = useRecord(CLIENTES_ENDPOINTS.one, values.pessoa_id);
    const { record: profissional } = useRecord(PROFISSIONAIS_ENDPOINTS.one, values.profissional_id);
    const pessoaAtual = String(pessoa?.id ?? '') === String(values.pessoa_id) ? pessoa : null;

    React.useEffect(() => {
        if (textoManual.current) return;
        setFieldValue('texto', gerarTextoAtestado(values, { pessoa: pessoaAtual }), false);
        // eslint-disable-next-line react-hooks/exhaustive-deps
    }, [
        regenerar, pessoaAtual, values.tipo, values.dt_atendimento, values.hr_inicio, values.hr_fim, values.dias_afastamento,
        values.dt_inicio_afastamento, values.acompanhante_nome, values.acompanhante_documento, values.acompanhante_parentesco,
    ]);

    React.useEffect(() => {
        if (registroManual.current || !profissional || String(profissional.id) !== String(values.profissional_id)) return;
        setFieldValue('registro_profissional', registroDoProfissional(profissional), false);
        // eslint-disable-next-line react-hooks/exhaustive-deps
    }, [profissional]);

    return null;
};

/**
 * Cadastro/edição de atestado.
 * `initialValues` / `displayValues` ({ pessoa, profissional }) permitem abrir já preenchido,
 * ex.: a partir de um atendimento da agenda.
 */
const FormAtestado = forwardRef(({ id, record, setCarregando, onSuccess, initialValues, displayValues = {} }, ref) => {
    const formikRef = React.useRef();
    // Na edição o texto gravado é preservado; no cadastro ele acompanha os campos.
    const textoManual = React.useRef(Boolean(record));
    const registroManual = React.useRef(Boolean(record?.registro_profissional));
    const [regenerar, setRegenerar] = React.useState(0);
    const { submit } = useCrudSubmit({
        save: ATESTADOS_ENDPOINTS.save,
        update: ATESTADOS_ENDPOINTS.update,
        id,
        setCarregando,
        onSuccess,
        successMessage: id ? 'Atestado atualizado' : 'Atestado emitido',
    });

    useImperativeHandle(ref, () => ({
        submitForm: () => formikRef.current && formikRef.current.handleSubmit(),
    }));

    return (
        <Formik
            innerRef={formikRef}
            initialValues={toInitialValues(record, initialValues)}
            enableReinitialize={true}
            validate={validate}
            onSubmit={(values) => submit(toPayload(values))}
        >
            {({ handleSubmit, values, setFieldValue }) => (
                <form onSubmit={handleSubmit} id="FormAtestado" noValidate>
                    <AutoPreenchimento textoManual={textoManual} registroManual={registroManual} regenerar={regenerar} />

                    <div className={estilosCrud.formSection}>Paciente e profissional</div>
                    <Row>
                        <LookupField
                            name="pessoa_id"
                            label="Cliente / paciente"
                            required
                            displayValue={record?.pessoa?.name ?? displayValues.pessoa}
                            fetchOptions={CLIENTES_ALL_POST}
                            searchComponent={Clientes}
                            modalTitle="Escolha o cliente"
                        />
                        <LookupField
                            name="profissional_id"
                            label="Profissional que assina"
                            displayValue={record?.profissional?.pessoa?.name ?? displayValues.profissional}
                            fetchOptions={PROFISSIONAIS_ALL_POST}
                            searchComponent={Profissionais}
                            modalTitle="Escolha o profissional"
                        />
                    </Row>

                    <div className={estilosCrud.formSection}>Atestado</div>
                    <Row>
                        <FormField name="tipo" label="Tipo" type="select" required options={TIPO_ATESTADO_OPTIONS} md={4} />
                        <FormField name="dt_atendimento" label="Data do atendimento" type="date" required md={4} />
                        <FormField name="hr_inicio" label="Entrada" type="time" md={2} />
                        <FormField name="hr_fim" label="Saída" type="time" md={2} />

                        {values.tipo === 'afastamento' && (
                            <>
                                <FormField name="dias_afastamento" label="Dias de afastamento" type="number" min={1} max={365} required md={4} />
                                <FormField name="dt_inicio_afastamento" label="A partir de" type="date" required md={4} />
                            </>
                        )}

                        {values.tipo === 'acompanhante' && (
                            <>
                                <FormField name="acompanhante_nome" label="Nome do acompanhante" required maxLength={255} md={6} />
                                <FormField name="acompanhante_documento" label="Documento (RG/CPF)" maxLength={50} md={3} />
                                <FormField
                                    name="acompanhante_parentesco"
                                    label="Parentesco"
                                    type="select"
                                    options={[{ label: 'Selecione...', value: '' }, ...PARENTESCO_OPTIONS]}
                                    md={3}
                                />
                            </>
                        )}

                        <FormField name="cid" label="CID (opcional)" maxLength={20} md={3} placeholder="Ex.: L70.0" />
                        <Col xs={12} md={9} className="mb-3 d-flex flex-column justify-content-end">
                            <Form.Check
                                type="switch"
                                id="exibir_cid"
                                label="Imprimir o CID no atestado (o paciente autorizou)"
                                checked={values.exibir_cid === 'yes'}
                                disabled={isBlank(values.cid)}
                                onChange={({ target }) => setFieldValue('exibir_cid', target.checked ? 'yes' : 'no')}
                            />
                            <Form.Text muted>Sem autorização expressa do paciente, o CID fica só no registro interno.</Form.Text>
                        </Col>
                    </Row>

                    <div className={estilosCrud.formSection}>Texto</div>
                    <Row>
                        <FormField
                            name="texto"
                            label="Texto do atestado"
                            type="textarea"
                            rows={6}
                            required
                            maxLength={5000}
                            md={12}
                            help="Gerado a partir dos campos acima. Você pode ajustar livremente; o que estiver aqui é o que será impresso."
                            onChange={({ target }) => {
                                textoManual.current = true;
                                setFieldValue('texto', target.value);
                            }}
                        />
                        <Col xs={12} className="mb-3">
                            <Button
                                size="sm"
                                variant="outline-secondary"
                                onClick={() => {
                                    textoManual.current = false;
                                    setRegenerar((n) => n + 1);
                                }}
                            >
                                <FontAwesomeIcon icon={faSyncAlt} /> Gerar texto padrão novamente
                            </Button>
                        </Col>
                    </Row>

                    <div className={estilosCrud.formSection}>Assinatura</div>
                    <Row>
                        <FormField
                            name="registro_profissional"
                            label="Registro no conselho (carimbo)"
                            maxLength={150}
                            md={6}
                            placeholder="Ex.: CRBM-GO 12345 · Biomedicina"
                            onChange={({ target }) => {
                                registroManual.current = true;
                                setFieldValue('registro_profissional', target.value);
                            }}
                        />
                        <FormField name="local_emissao" label="Local de emissão" maxLength={150} md={6} help="Em branco: cidade da filial." />
                    </Row>
                </form>
            )}
        </Formik>
    );
});

export default FormAtestado;
