import React, { forwardRef, useImperativeHandle } from 'react';
import { Formik } from 'formik';
import { Row } from 'react-bootstrap';
import { FormField, useCrudSubmit, useOptionsList } from '../../Crud/index.js';
import { YES_NO_OPTIONS, toOptions } from '../../../functions/apiData.js';
import { PAIS_ENDPOINTS } from '../../Pais/Routes/index.js';
import { ESTADO_ENDPOINTS } from '../Routes/index.js';

const toInitialValues = (record) => ({
    nmEStado: record?.nmEStado ?? '',
    codEstado: record?.codEstado ?? '',
    sigla: record?.sigla ?? '',
    pais_id: record?.pais_id ?? '',
    padrao: record?.padrao ?? 'no',
});

const isBlank = (value) => String(value ?? '').trim() === '';

/** Regras alinhadas com a validação da API. */
const validate = (values) => {
    const errors = {};

    ['nmEStado', 'codEstado', 'sigla', 'pais_id', 'padrao'].forEach((field) => {
        if (isBlank(values[field])) errors[field] = 'Obrigatório';
    });

    if (!errors.sigla && String(values.sigla).trim().length !== 2) errors.sigla = 'A sigla deve ter 2 letras';

    return errors;
};

const FormEstado = forwardRef(({ id, record, setCarregando, onSuccess }, ref) => {
    const formikRef = React.useRef();
    const paises = useOptionsList(PAIS_ENDPOINTS.all);
    const { submit } = useCrudSubmit({
        save: ESTADO_ENDPOINTS.save,
        update: ESTADO_ENDPOINTS.update,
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
            onSubmit={(values) => submit({ ...values, sigla: String(values.sigla).toUpperCase() })}
        >
            {({ handleSubmit }) => (
                <form onSubmit={handleSubmit} id="FormEstado" noValidate>
                    <Row>
                        <FormField name="nmEStado" label="Nome" required autoFocus maxLength={255} />
                        <FormField name="sigla" label="Sigla" required maxLength={2} md={2} />
                        <FormField name="codEstado" label="Código do estado" required md={4} />
                        <FormField
                            name="pais_id"
                            label="País"
                            type="select"
                            required
                            options={toOptions(paises.list, { labelKey: 'nmPais' })}
                            disabled={paises.loading}
                        />
                        <FormField name="padrao" label="Padrão" type="select" required options={YES_NO_OPTIONS} />
                    </Row>
                </form>
            )}
        </Formik>
    );
});

export default FormEstado;
