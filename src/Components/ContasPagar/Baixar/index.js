import React, { forwardRef, useImperativeHandle } from 'react';
import { Formik } from 'formik';
import { Col, Form, Row } from 'react-bootstrap';
import { CrudFormModal, DetailsList, FormField, useCrudSubmit, estilosCrud } from '../../Crud/index.js';
import { FORMAT_DATA_PT_BR, FORMAT_MONEY } from '../../../functions/index.js';
import CaixaSelectField from '../../Caixa/CaixaSelectField.js';
import { CONTAS_PAGAR_ENDPOINTS } from '../Routes/index.js';
import { saldoAberto, valorFinalBaixa, categoriaLabel, estaVencida, toNumber, round2 } from '../constants.js';

const VALORES = ['vr_pago', 'vr_juros', 'vr_multa', 'vr_acrescimo', 'vr_desconto'];
const isBlank = (value) => String(value ?? '').trim() === '';

/**
 * Regras do pagamento (API: PayOffAccountPayableRequest + ContaPagarHelper::baixar):
 *  - caixa e observação obrigatórios;
 *  - valores não negativos, principal até o saldo em aberto;
 *  - valor final (principal + juros + multa + acréscimo - desconto) maior que zero.
 * O saldo do caixa é conferido pela API (caixa "positivo" não pode ficar negativo).
 */
export const makeValidate = (saldo) => (values) => {
    const errors = {};

    if (isBlank(values.caixa_id)) errors.caixa_id = 'Obrigatório';

    const observacao = String(values.ds_observacao ?? '').trim();
    if (observacao.length < 2) errors.ds_observacao = 'Informe uma observação (mín. 2 caracteres)';
    else if (observacao.length > 255) errors.ds_observacao = 'Máximo de 255 caracteres';

    VALORES.forEach((field) => {
        if (!isBlank(values[field]) && toNumber(values[field]) < 0) errors[field] = 'Não pode ser negativo';
    });

    if (!(toNumber(values.vr_pago) > 0)) errors.vr_pago = 'Informe o valor pago';
    else if (toNumber(values.vr_pago) > saldo) errors.vr_pago = `Máximo: ${FORMAT_MONEY(saldo)}`;

    if (!errors.vr_desconto && valorFinalBaixa(values) <= 0) errors.vr_desconto = 'O desconto não pode zerar o pagamento';

    return errors;
};

const FormBaixarContasPagar = forwardRef(({ id, record, setCarregando, onSuccess }, ref) => {
    const formikRef = React.useRef();
    const saldo = saldoAberto(record);
    const { submit } = useCrudSubmit({
        update: CONTAS_PAGAR_ENDPOINTS.baixar,
        id,
        setCarregando,
        onSuccess,
        successMessage: 'Pagamento registrado com sucesso',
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
            {estaVencida(record) && (
                <div className="alert alert-warning py-2" role="alert">
                    Conta vencida em {FORMAT_DATA_PT_BR(record?.dtVencimento)}. Informe juros e multa, se houver.
                </div>
            )}

            <DetailsList
                title={record?.pessoa?.name}
                items={[
                    { label: 'Categoria', value: categoriaLabel(record?.categoria) },
                    { label: 'Valor', value: FORMAT_MONEY(record?.vrLiquido) },
                    { label: 'Já pago', value: FORMAT_MONEY(record?.vrPago) },
                    { label: 'Em aberto', value: <strong>{FORMAT_MONEY(saldo)}</strong> },
                    { label: 'Vencimento', value: FORMAT_DATA_PT_BR(record?.dtVencimento) },
                    { label: 'Descrição', value: record?.descricao, full: true },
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
                    <form onSubmit={handleSubmit} id="FormBaixarContasPagar" noValidate>
                        <Row>
                            <CaixaSelectField label="Caixa de saída" required md={6} />
                            <FormField
                                name="vr_pago"
                                label="Valor pago (R$)"
                                type="number"
                                step="0.01"
                                min="0"
                                required
                                md={6}
                                help="Informe menos que o saldo para um pagamento parcial."
                            />
                        </Row>

                        <div className={estilosCrud.formSection}>Ajustes</div>
                        <Row>
                            <FormField name="vr_juros" label="Juros (R$)" type="number" step="0.01" min="0" md={3} />
                            <FormField name="vr_multa" label="Multa (R$)" type="number" step="0.01" min="0" md={3} />
                            <FormField name="vr_acrescimo" label="Acréscimo (R$)" type="number" step="0.01" min="0" md={3} />
                            <FormField name="vr_desconto" label="Desconto (R$)" type="number" step="0.01" min="0" md={3} />
                            <Col xs={12} md={6} className="mb-3">
                                <Form.Label className="mb-1" htmlFor="valor-final-pagamento">Valor que sai do caixa</Form.Label>
                                <Form.Control
                                    id="valor-final-pagamento"
                                    size="sm"
                                    readOnly
                                    value={FORMAT_MONEY(valorFinalBaixa(values))}
                                    className="fw-bold"
                                />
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
        title={`Pagar conta nº ${id}`}
        id={id}
        fetchOne={CONTAS_PAGAR_ENDPOINTS.one}
        form={FormBaixarContasPagar}
        onClose={onClose}
        onSaved={onSaved}
    />
);

export default Baixar;
