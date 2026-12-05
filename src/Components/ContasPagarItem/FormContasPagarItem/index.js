import React, { forwardRef, useImperativeHandle } from 'react';
import { Formik } from 'formik';
import { Row } from 'react-bootstrap';
import { FormField, useCrudSubmit } from '../../Crud/index.js';
import Details from '../Visualizar/details.js';
import { CONTAS_PAGAR_ITEM_ENDPOINTS } from '../Routes/index.js';

const toInitialValues = (record) => ({
    documento: record?.documento ?? '',
    dtPagamento: record?.dtPagamento ? String(record.dtPagamento).slice(0, 10) : '',
    descricao: record?.descricao ?? '',
});

/**
 * Valores e situação são controlados pela API (baixa/estorno); aqui só os dados descritivos.
 * A data prevista só pode mudar enquanto o pagamento não foi baixado.
 */
const toPayload = (values, record) => ({
    documento: values.documento || null,
    descricao: values.descricao || null,
    ...(record?.status === 'aberto' ? { dtPagamento: values.dtPagamento || null } : {}),
});

const FormContasPagarItem = forwardRef(({ id, record, setCarregando, onSuccess }, ref) => {
    const formikRef = React.useRef();
    const { submit } = useCrudSubmit({
        update: CONTAS_PAGAR_ITEM_ENDPOINTS.update,
        id,
        setCarregando,
        onSuccess,
    });

    useImperativeHandle(ref, () => ({
        submitForm: () => formikRef.current && formikRef.current.handleSubmit(),
    }));

    return (
        <>
            <Details record={record} compact />
            <Formik
                innerRef={formikRef}
                initialValues={toInitialValues(record)}
                enableReinitialize={true}
                onSubmit={(values) => submit(toPayload(values, record))}
            >
                {({ handleSubmit }) => (
                    <form onSubmit={handleSubmit} id="FormContasPagarItem" noValidate>
                        <Row>
                            <FormField name="documento" label="Documento" maxLength={255} />
                            <FormField
                                name="dtPagamento"
                                label="Data prevista de pagamento"
                                type="date"
                                disabled={record?.status !== 'aberto'}
                            />
                            <FormField name="descricao" label="Descrição" type="textarea" maxLength={255} md={12} />
                        </Row>
                    </form>
                )}
            </Formik>
        </>
    );
});

export default FormContasPagarItem;
