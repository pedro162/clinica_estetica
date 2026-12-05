import React, { forwardRef, useImperativeHandle } from 'react';
import { Formik } from 'formik';
import { Row } from 'react-bootstrap';
import { FormField, useCrudSubmit } from '../../Crud/index.js';
import { YES_NO_OPTIONS } from '../../../functions/apiData.js';
import { PAIS_ENDPOINTS } from '../Routes/index.js';

const toInitialValues = (record) => ({
    nmPais: record?.nmPais ?? '',
    cdPais: record?.cdPais ?? '',
    padrao: record?.padrao ?? 'no',
});

const isBlank = (value) => String(value ?? '').trim() === '';

/** Regras alinhadas com StoreCountryRequest da API. */
const validate = (values) => {
    const errors = {};

    ['nmPais', 'cdPais', 'padrao'].forEach((field) => {
        if (isBlank(values[field])) errors[field] = 'Obrigatório';
    });

    return errors;
};

const FormPais = forwardRef(({ id, record, setCarregando, onSuccess }, ref) => {
    const formikRef = React.useRef();
    const { submit } = useCrudSubmit({
        save: PAIS_ENDPOINTS.save,
        update: PAIS_ENDPOINTS.update,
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
            onSubmit={(values) => submit({ ...values, active: 'yes' })}
        >
            {({ handleSubmit }) => (
                <form onSubmit={handleSubmit} id="FormPais" noValidate>
                    <Row>
                        <FormField name="nmPais" label="Nome" required autoFocus maxLength={255} />
                        <FormField name="cdPais" label="Código do país" required maxLength={255} md={3} />
                        <FormField name="padrao" label="Padrão" type="select" required options={YES_NO_OPTIONS} md={3} />
                    </Row>
                </form>
            )}
        </Formik>
    );
});

export default FormPais;
