import React, { forwardRef, useImperativeHandle } from 'react';
import { Formik } from 'formik';
import { Col, Form, Row } from 'react-bootstrap';
import { CrudFormModal, FormField, useCrudSubmit, estilosCrud } from '../../Crud/index.js';
import { FORMAT_MONEY } from '../../../functions/index.js';
import Details from '../Visualizar/details.js';
import { CONSULTA_ENDPOINTS } from '../Routes/index.js';
import { valorTotalAtendimento } from '../constants.js';

const VALORES = ['vr_atendimento', 'vr_desconto', 'vr_acrescimo'];
const toNumberOrZero = (value) => (value === '' || value === null || value === undefined ? 0 : Number(value) || 0);

/** Regras alinhadas com AtendimentoController::finalizar da API. */
const validate = (values) => {
    const errors = {};
    VALORES.forEach((field) => {
        if (toNumberOrZero(values[field]) < 0) errors[field] = 'Não pode ser negativo';
    });
    if (!errors.vr_desconto && toNumberOrZero(values.vr_desconto) > toNumberOrZero(values.vr_atendimento) + toNumberOrZero(values.vr_acrescimo)) {
        errors.vr_desconto = 'O desconto não pode ser maior que o valor';
    }
    if (values.gerar_cobranca && !(valorTotalAtendimento(values) > 0)) {
        errors.vr_atendimento = 'Informe o valor para gerar a cobrança';
    }
    if (String(values.ds_conclusao ?? '').length > 255) errors.ds_conclusao = 'Máximo de 255 caracteres';
    return errors;
};

const FormConcluirConsulta = forwardRef(({ id, record, setCarregando, onSuccess }, ref) => {
    const formikRef = React.useRef();
    const gerarCobrancaRef = React.useRef(true);
    const { submit } = useCrudSubmit({
        update: CONSULTA_ENDPOINTS.finish,
        id,
        setCarregando,
        // Repassa ao pai o atendimento atualizado e se deve abrir a cobrança.
        onSuccess: (json) => onSuccess({ json, record, gerarCobranca: gerarCobrancaRef.current, values: formikRef.current?.values }),
        successMessage: 'Atendimento concluído',
    });

    useImperativeHandle(ref, () => ({
        submitForm: () => formikRef.current && formikRef.current.handleSubmit(),
    }));

    const onSubmit = (values) => {
        gerarCobrancaRef.current = Boolean(values.gerar_cobranca);
        const payload = { ds_conclusao: String(values.ds_conclusao ?? '').trim() || null };
        VALORES.forEach((field) => { payload[field] = toNumberOrZero(values[field]); });
        return submit(payload);
    };

    return (
        <>
            <Details record={record} />
            <Formik
                innerRef={formikRef}
                initialValues={{
                    vr_atendimento: record?.vr_atendimento ? Number(record.vr_atendimento) : '',
                    vr_desconto: record?.vr_desconto ? Number(record.vr_desconto) : '',
                    vr_acrescimo: record?.vr_acrescimo ? Number(record.vr_acrescimo) : '',
                    ds_conclusao: '',
                    gerar_cobranca: true,
                }}
                enableReinitialize={true}
                validate={validate}
                onSubmit={onSubmit}
            >
                {({ handleSubmit, values, setFieldValue }) => (
                    <form onSubmit={handleSubmit} id="FormConcluirConsulta" noValidate>
                        <div className={estilosCrud.formSection}>Valores do atendimento</div>
                        <Row>
                            <FormField name="vr_atendimento" label="Valor" type="money" min="0" md={3} autoFocus />
                            <FormField name="vr_acrescimo" label="Acréscimo" type="money" min="0" md={3} />
                            <FormField name="vr_desconto" label="Desconto" type="money" min="0" md={3} />
                            <Col xs={12} md={3} className="mb-3">
                                <Form.Label className="mb-1">Total a cobrar</Form.Label>
                                <Form.Control size="sm" readOnly value={`R$ ${FORMAT_MONEY(valorTotalAtendimento(values))}`} className="fw-bold" />
                            </Col>
                            <FormField name="ds_conclusao" label="Observação da conclusão" type="textarea" maxLength={255} md={12} />
                            <Col xs={12} className="mb-2">
                                <Form.Check
                                    type="switch"
                                    id="gerar_cobranca"
                                    label="Gerar contas a receber para o cliente pagar"
                                    checked={values.gerar_cobranca}
                                    onChange={({ target }) => setFieldValue('gerar_cobranca', target.checked)}
                                />
                                <Form.Text muted>
                                    Ao concluir, abre o lançamento já preenchido com o cliente, a filial e o total — você só escolhe a forma de pagamento e o vencimento.
                                </Form.Text>
                            </Col>
                        </Row>
                    </form>
                )}
            </Formik>
        </>
    );
});

/**
 * Conclusão do atendimento.
 * onSaved({ json, record, gerarCobranca, values }) é chamado após concluir.
 */
const Concluir = ({ id, onClose, onSaved }) => (
    <CrudFormModal
        title={`Concluir atendimento nº ${id}`}
        id={id}
        fetchOne={CONSULTA_ENDPOINTS.one}
        form={FormConcluirConsulta}
        submitLabel="Concluir atendimento"
        onClose={onClose}
        onSaved={onSaved}
    />
);

export default Concluir;
