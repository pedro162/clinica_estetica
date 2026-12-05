import React, { forwardRef, useImperativeHandle } from 'react';
import { Formik } from 'formik';
import { Row } from 'react-bootstrap';
import { FormField, useCrudSubmit } from '../../Crud/index.js';
import { TIPO_PARAMETRO_OPTIONS } from '../constants.js';
import { PARAMETRO_ENDPOINTS } from '../Routes/index.js';

const toInitialValues = (record) => ({
    name: record?.name ?? '',
    type: record?.type ?? '',
    vrMin: record?.vrMin ?? '',
    vrMax: record?.vrMax ?? '',
});

const isBlank = (value) => String(value ?? '').trim() === '';

/** Regras alinhadas com ParametroController::validaRequest da API. */
const validate = (values) => {
    const errors = {};

    ['name', 'type', 'vrMin', 'vrMax'].forEach((field) => {
        if (isBlank(values[field])) errors[field] = 'Obrigatório';
    });

    if (!errors.name && String(values.name).trim().length < 2) errors.name = 'Informe pelo menos 2 caracteres';
    ['vrMin', 'vrMax'].forEach((field) => {
        if (!errors[field] && (Number.isNaN(Number(values[field])) || Number(values[field]) < 0)) {
            errors[field] = 'Informe um valor maior ou igual a zero';
        }
    });
    if (!errors.vrMin && !errors.vrMax && Number(values.vrMin) > Number(values.vrMax)) {
        errors.vrMax = 'Deve ser maior ou igual ao valor mínimo';
    }

    return errors;
};

const FormParametro = forwardRef(({ id, record, setCarregando, onSuccess }, ref) => {
    const formikRef = React.useRef();
    const { submit } = useCrudSubmit({
        save: PARAMETRO_ENDPOINTS.save,
        update: PARAMETRO_ENDPOINTS.update,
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
            onSubmit={(values) => submit({ ...values, ...(id ? { id } : {}) })}
        >
            {({ handleSubmit }) => (
                <form onSubmit={handleSubmit} id="FormParametro" noValidate>
                    <Row>
                        <FormField name="name" label="Descrição" required autoFocus maxLength={255} />
                        <FormField name="type" label="Tipo" type="select" required options={TIPO_PARAMETRO_OPTIONS} />
                        <FormField name="vrMin" label="Valor mínimo" type="number" min={0} step="0.01" required />
                        <FormField name="vrMax" label="Valor máximo" type="number" min={0} step="0.01" required />
                    </Row>
                </form>
            )}
        </Formik>
    );
});

export default FormParametro;
