import React, { forwardRef, useImperativeHandle } from 'react';
import { Formik } from 'formik';
import { Row } from 'react-bootstrap';
import { FormField, useCrudSubmit } from '../../Crud/index.js';
import Details from '../Visualizar/details.js';
import { CONTAS_RECEBER_ITEM_ENDPOINTS } from '../Routes/index.js';

const toInitialValues = (record) => ({
    documento: record?.documento ?? '',
    dtPagamento: record?.dtPagamento ? String(record.dtPagamento).slice(0, 10) : '',
    descricao: record?.descricao ?? '',
});

/** Valores e situação da parcela são controlados pela API (baixa/estorno); aqui só os dados descritivos. */
const toPayload = (values) => ({
    documento: values.documento || null,
    dtPagamento: values.dtPagamento || null,
    descricao: values.descricao || null,
});

const FormContasReceberItem = forwardRef(({ id, record, setCarregando, onSuccess }, ref) => {
    const formikRef = React.useRef();
    const { submit } = useCrudSubmit({
        update: CONTAS_RECEBER_ITEM_ENDPOINTS.update,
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
                onSubmit={(values) => submit(toPayload(values))}
            >
                {({ handleSubmit }) => (
                    <form onSubmit={handleSubmit} id="FormContasReceberItem" noValidate>
                        <Row>
                            <FormField name="documento" label="Documento" maxLength={255} />
                            <FormField name="dtPagamento" label="Data prevista de pagamento" type="date" />
                            <FormField name="descricao" label="Descrição" type="textarea" maxLength={255} md={12} />
                        </Row>
                    </form>
                )}
            </Formik>
        </>
    );
});

export default FormContasReceberItem;
