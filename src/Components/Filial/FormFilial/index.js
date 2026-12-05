import React, { forwardRef, useImperativeHandle } from 'react';
import { Formik } from 'formik';
import { Row } from 'react-bootstrap';
import { useCrudSubmit, LookupField } from '../../Crud/index.js';
import { CLIENTES_ALL_POST } from '../../../api/endpoints/geral.js';
import Clientes from '../../Clientes/index.js';
import { FILIAL_ENDPOINTS } from '../Routes/index.js';

const toInitialValues = (record) => ({
    pessoa_id: record?.pessoa_id ?? '',
});

const isBlank = (value) => String(value ?? '').trim() === '';

/** Regras alinhadas com a validação da API. */
const validate = (values) => {
    const errors = {};

    ['pessoa_id'].forEach((field) => {
        if (isBlank(values[field])) errors[field] = 'Obrigatório';
    });

    return errors;
};

const FormFilial = forwardRef(({ id, record, setCarregando, onSuccess }, ref) => {
    const formikRef = React.useRef();
    const { submit } = useCrudSubmit({
        save: FILIAL_ENDPOINTS.save,
        update: FILIAL_ENDPOINTS.update,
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
                <form onSubmit={handleSubmit} id="FormFilial" noValidate>
                    <Row>
                        <LookupField
                            name="pessoa_id"
                            label="Pessoa (empresa)"
                            required
                            md={12}
                            displayValue={record?.pessoa?.name ?? record?.name_filial}
                            fetchOptions={CLIENTES_ALL_POST}
                            searchComponent={Clientes}
                            modalTitle="Escolha a pessoa da filial"
                        />
                    </Row>
                </form>
            )}
        </Formik>
    );
});

export default FormFilial;
