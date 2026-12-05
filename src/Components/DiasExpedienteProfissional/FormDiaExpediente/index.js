import React, { forwardRef, useImperativeHandle } from 'react';
import { Formik } from 'formik';
import { Row } from 'react-bootstrap';
import { FormField, useCrudSubmit, LookupField } from '../../Crud/index.js';
import { PROFISSIONAIS_ALL_POST } from '../../../api/endpoints/geral.js';
import Profissionais from '../../Profissionais/index.js';
import { DIAS_SEMANA_OPTIONS } from '../constants.js';
import { DIAS_EXPEDIENTE_ENDPOINTS } from '../Routes/index.js';

const toInitialValues = (record) => ({
    profissional_id: record?.profissional_id ?? '',
    nr_dia: record?.nr_dia ?? '',
});

const isBlank = (value) => String(value ?? '').trim() === '';

/** Regras alinhadas com a validação da API. */
const validate = (values) => {
    const errors = {};

    ['profissional_id', 'nr_dia'].forEach((field) => {
        if (isBlank(values[field])) errors[field] = 'Obrigatório';
    });

    return errors;
};

const FormDiaExpediente = forwardRef(({ id, record, setCarregando, onSuccess }, ref) => {
    const formikRef = React.useRef();
    const { submit } = useCrudSubmit({
        save: DIAS_EXPEDIENTE_ENDPOINTS.save,
        update: DIAS_EXPEDIENTE_ENDPOINTS.update,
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
                <form onSubmit={handleSubmit} id="FormDiaExpediente" noValidate>
                    <Row>
                        <LookupField
                            name="profissional_id"
                            label="Profissional"
                            required
                            displayValue={record?.name_profissional}
                            fetchOptions={PROFISSIONAIS_ALL_POST}
                            searchComponent={Profissionais}
                            modalTitle="Escolha o profissional"
                        />
                        <FormField name="nr_dia" label="Dia da semana" type="select" required options={DIAS_SEMANA_OPTIONS} />
                    </Row>
                </form>
            )}
        </Formik>
    );
});

export default FormDiaExpediente;
