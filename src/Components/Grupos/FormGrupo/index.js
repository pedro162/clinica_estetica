import React, { forwardRef, useImperativeHandle } from 'react';
import { Formik } from 'formik';
import { Row } from 'react-bootstrap';
import { FormField, useCrudSubmit } from '../../Crud/index.js';
import { GRUPOS_ENDPOINTS } from '../Routes/index.js';

const toInitialValues = (record) => ({
    name: record?.name ?? '',
    descricao: record?.descricao ?? '',
});

const isBlank = (value) => String(value ?? '').trim() === '';

/** Regras alinhadas com a validação da API. */
const validate = (values) => {
    const errors = {};

    ['name'].forEach((field) => {
        if (isBlank(values[field])) errors[field] = 'Obrigatório';
    });

    if (!errors.name && String(values.name).trim().length < 2) errors.name = 'Informe pelo menos 2 caracteres';

    return errors;
};

const FormGrupo = forwardRef(({ id, record, setCarregando, onSuccess }, ref) => {
    const formikRef = React.useRef();
    const { submit } = useCrudSubmit({
        save: GRUPOS_ENDPOINTS.save,
        update: GRUPOS_ENDPOINTS.update,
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
                <form onSubmit={handleSubmit} id="FormGrupo" noValidate>
                    <Row>
                        <FormField name="name" label="Nome" required autoFocus maxLength={255} />
                        <FormField name="descricao" label="Descrição" maxLength={255} />
                    </Row>
                </form>
            )}
        </Formik>
    );
});

export default FormGrupo;
