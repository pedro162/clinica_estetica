import React, { forwardRef, useImperativeHandle } from 'react';
import { Formik } from 'formik';
import { Row } from 'react-bootstrap';
import { FormField, useCrudSubmit } from '../../Crud/index.js';
import { CATEGORIA_EVENTO_ENDPOINTS } from '../Routes/index.js';

const toInitialValues = (record) => ({
    name: record?.name ?? '',
});

const isBlank = (value) => String(value ?? '').trim() === '';

/** Regras alinhadas com a validação da API. */
const validate = (values) => {
    const errors = {};

    ['name'].forEach((field) => {
        if (isBlank(values[field])) errors[field] = 'Obrigatório';
    });

    return errors;
};

const FormCategoriaEvento = forwardRef(({ id, record, setCarregando, onSuccess }, ref) => {
    const formikRef = React.useRef();
    const { submit } = useCrudSubmit({
        save: CATEGORIA_EVENTO_ENDPOINTS.save,
        update: CATEGORIA_EVENTO_ENDPOINTS.update,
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
            onSubmit={(values) => submit(values)}
        >
            {({ handleSubmit }) => (
                <form onSubmit={handleSubmit} id="FormCategoriaEvento" noValidate>
                    <Row>
                        <FormField name="name" label="Nome" required autoFocus maxLength={255} md={12} />
                    </Row>
                </form>
            )}
        </Formik>
    );
});

export default FormCategoriaEvento;
