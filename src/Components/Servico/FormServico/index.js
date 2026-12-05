import React, { forwardRef, useImperativeHandle } from 'react';
import { Formik } from 'formik';
import { Row } from 'react-bootstrap';
import { FormField, useCrudSubmit } from '../../Crud/index.js';
import { TIPO_SERVICO_OPTIONS } from '../constants.js';
import { SERVICO_ENDPOINTS } from '../Routes/index.js';

const toInitialValues = (record) => ({
    name: record?.name ?? '',
    descricao: record?.descricao ?? '',
    unidade: record?.unidade ?? '',
    type: record?.type ?? '',
    vrServico: record?.vrServico ?? '',
});

const isBlank = (value) => String(value ?? '').trim() === '';

/** Regras alinhadas com StoreServiceRequest da API. */
const validate = (values) => {
    const errors = {};

    ['name', 'vrServico'].forEach((field) => {
        if (isBlank(values[field])) errors[field] = 'Obrigatório';
    });

    if (!errors.vrServico && (Number.isNaN(Number(values.vrServico)) || Number(values.vrServico) < 0)) {
        errors.vrServico = 'Informe um valor maior ou igual a zero';
    }

    return errors;
};

const FormServico = forwardRef(({ id, record, setCarregando, onSuccess }, ref) => {
    const formikRef = React.useRef();
    const { submit } = useCrudSubmit({
        save: SERVICO_ENDPOINTS.save,
        update: SERVICO_ENDPOINTS.update,
        id,
        setCarregando,
        onSuccess,
    });

    useImperativeHandle(ref, () => ({
        submitForm: () => formikRef.current && formikRef.current.handleSubmit(),
    }));

    return (
        <Formik
            innerRef={formikRef}
            initialValues={toInitialValues(record)}
            enableReinitialize={true}
            validate={validate}
            onSubmit={(values) => submit({
                ...values,
                descricao: values.descricao || null,
                unidade: values.unidade || null,
                type: values.type || null,
            })}
        >
            {({ handleSubmit }) => (
                <form onSubmit={handleSubmit} id="FormServico" noValidate>
                    <Row>
                        <FormField name="name" label="Nome" required autoFocus maxLength={255} />
                        <FormField name="vrServico" label="Valor (R$)" type="number" min={0} step="0.01" required md={3} />
                        <FormField name="type" label="Tipo" type="select" options={TIPO_SERVICO_OPTIONS} md={3} />
                        <FormField name="unidade" label="Unidade" maxLength={255} help="Ex.: sessão, hora, mês" />
                        <FormField name="descricao" label="Descrição" type="textarea" maxLength={255} md={12} />
                    </Row>
                </form>
            )}
        </Formik>
    );
});

export default FormServico;
