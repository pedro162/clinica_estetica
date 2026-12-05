import React, { forwardRef, useImperativeHandle } from 'react';
import { Formik } from 'formik';
import { Col, Form, Row } from 'react-bootstrap';
import { CrudFormModal, DetailsList, FormField, useCrudSubmit, estilosCrud } from '../../Crud/index.js';
import { FORMAT_DATA_PT_BR, FORMAT_MONEY } from '../../../functions/index.js';
import CaixaSelectField from '../../Caixa/CaixaSelectField.js';
import { CONTAS_RECEBER_ENDPOINTS } from '../Routes/index.js';
import { saldoAberto, valorFinalBaixa, toNumber, round2 } from '../constants.js';

const VALORES = ['vr_pago', 'vr_juros', 'vr_multa', 'vr_acrescimo', 'vr_desconto'];
const isBlank = (value) => String(value ?? '').trim() === '';

/**
 * Regras da baixa (API: PayOffAccountReceivableRequest + ContaReceberHelper::baixar):
 *  - caixa e observação obrigatórios;
 *  - valores não negativos, valor baixado até o saldo em aberto;
 *  - valor final (baixado + juros + multa + acréscimo - desconto) maior que zero.
 */
const makeValidate = (saldo) => (values) => {
    const errors = {};

    if (isBlank(values.caixa_id)) errors.caixa_id = 'Obrigatório';

    const observacao = String(values.ds_observacao ?? '').trim();
    if (observacao.length < 2) errors.ds_observacao = 'Informe uma observação (mín. 2 caracteres)';
    else if (observacao.length > 255) errors.ds_observacao = 'Máximo de 255 caracteres';

    VALORES.forEach((field) => {
        if (!isBlank(values[field]) && toNumber(values[field]) < 0) errors[field] = 'Não pode ser negativo';
    });

    if (!(toNumber(values.vr_pago) > 0)) errors.vr_pago = 'Informe o valor recebido';
    else if (toNumber(values.vr_pago) > saldo) errors.vr_pago = `Máximo: ${FORMAT_MONEY(saldo)}`;

    if (!errors.vr_desconto && valorFinalBaixa(values) <= 0) errors.vr_desconto = 'O desconto não pode zerar a baixa';

    return errors;
};

const FormBaixarContasReceber = forwardRef(({ id, record, setCarregando, onSuccess }, ref) => {
    const formikRef = React.useRef();
    const saldo = saldoAberto(record);
    const { submit } = useCrudSubmit({
        update: CONTAS_RECEBER_ENDPOINTS.baixar,
        id,
        setCarregando,
        onSuccess,
        successMessage: 'Baixa realizada com sucesso',
    });

    useImperativeHandle(ref, () => ({
        submitForm: () => formikRef.current && formikRef.current.handleSubmit(),
    }));

    const onSubmit = (values) => {
        const payload = { caixa_id: values.caixa_id, ds_observacao: String(values.ds_observacao).trim() };
        VALORES.forEach((field) => { payload[field] = round2(values[field]); });
        payload.vr_final = valorFinalBaixa(values);
        return submit(payload);
    };

    return (
        <>
            <DetailsList
                title={record?.pessoa?.name}
                items={[
                    { label: 'Valor', value: FORMAT_MONEY(record?.vrLiquido) },
                    { label: 'Já recebido', value: FORMAT_MONEY(record?.vrPago) },
                    { label: 'Em aberto', value: <strong>{FORMAT_MONEY(saldo)}</strong> },
                    { label: 'Vencimento', value: FORMAT_DATA_PT_BR(record?.dtVencimento) },
                ]}
            />

            <Formik
                innerRef={formikRef}
                initialValues={{ caixa_id: '', vr_pago: saldo, vr_juros: '', vr_multa: '', vr_acrescimo: '', vr_desconto: '', ds_observacao: '' }}
                enableReinitialize={true}
                validate={makeValidate(saldo)}
                onSubmit={onSubmit}
            >
                {({ handleSubmit, values }) => (
                    <form onSubmit={handleSubmit} id="FormBaixarContasReceber" noValidate>
                        <Row>
                            <CaixaSelectField required md={6} />
                            <FormField
                                name="vr_pago"
                                label="Valor recebido (R$)"
                                type="number"
                                step="0.01"
                                min="0"
                                required
                                md={6}
                                help="Informe menos que o saldo para uma baixa parcial."
                            />
                        </Row>

                        <div className={estilosCrud.formSection}>Ajustes</div>
                        <Row>
                            <FormField name="vr_juros" label="Juros (R$)" type="number" step="0.01" min="0" md={3} />
                            <FormField name="vr_multa" label="Multa (R$)" type="number" step="0.01" min="0" md={3} />
                            <FormField name="vr_acrescimo" label="Acréscimo (R$)" type="number" step="0.01" min="0" md={3} />
                            <FormField name="vr_desconto" label="Desconto (R$)" type="number" step="0.01" min="0" md={3} />
                            <Col xs={12} md={6} className="mb-3">
                                <Form.Label className="mb-1">Valor final da baixa</Form.Label>
                                <Form.Control size="sm" readOnly value={FORMAT_MONEY(valorFinalBaixa(values))} className="fw-bold" />
                            </Col>
                            <FormField name="ds_observacao" label="Observação" type="textarea" required maxLength={255} md={12} />
                        </Row>
                    </form>
                )}
            </Formik>
        </>
    );
});

const Baixar = ({ id, onClose, onSaved }) => (
    <CrudFormModal
        title={`Receber conta nº ${id}`}
        id={id}
        fetchOne={CONTAS_RECEBER_ENDPOINTS.one}
        form={FormBaixarContasReceber}
        onClose={onClose}
        onSaved={onSaved}
    />
);

export default Baixar;
