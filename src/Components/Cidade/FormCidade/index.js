import React, { forwardRef, useImperativeHandle } from 'react';
import { Formik } from 'formik';
import { Row } from 'react-bootstrap';
import { FormField, useCrudSubmit, useOptionsList } from '../../Crud/index.js';
import { toOptions } from '../../../functions/apiData.js';
import { ESTADO_ENDPOINTS } from '../../Estado/Routes/index.js';
import { CIDADE_ENDPOINTS } from '../Routes/index.js';

const toInitialValues = (record) => ({
    nmCidade: record?.nmCidade ?? '',
    cdCidade: record?.cdCidade ?? '',
    sigla: record?.sigla ?? '',
    estado_id: record?.estado_id ?? '',
});

const isBlank = (value) => String(value ?? '').trim() === '';

/** Regras alinhadas com StoreCityRequest da API. */
const validate = (values) => {
    const errors = {};

    ['nmCidade', 'cdCidade', 'estado_id'].forEach((field) => {
        if (isBlank(values[field])) errors[field] = 'Obrigatório';
    });

    if (!errors.nmCidade && String(values.nmCidade).trim().length < 2) errors.nmCidade = 'Informe pelo menos 2 caracteres';
    if (!isBlank(values.sigla) && String(values.sigla).trim().length < 2) errors.sigla = 'Informe pelo menos 2 caracteres';

    return errors;
};

const FormCidade = forwardRef(({ id, record, setCarregando, onSuccess }, ref) => {
    const formikRef = React.useRef();
    const estados = useOptionsList(ESTADO_ENDPOINTS.all);
    const { submit } = useCrudSubmit({
        save: CIDADE_ENDPOINTS.save,
        update: CIDADE_ENDPOINTS.update,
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
                <form onSubmit={handleSubmit} id="FormCidade" noValidate>
                    <Row>
                        <FormField name="nmCidade" label="Nome" required autoFocus maxLength={255} />
                        <FormField name="sigla" label="Sigla" maxLength={100} md={2} />
                        <FormField name="cdCidade" label="Código IBGE" required maxLength={100} md={4} />
                        <FormField
                            name="estado_id"
                            label="Estado"
                            type="select"
                            required
                            options={toOptions(estados.list, { getLabel: (estado) => `${estado.nmEStado} (${estado.sigla})` })}
                            disabled={estados.loading}
                        />
                    </Row>
                </form>
            )}
        </Formik>
    );
});

export default FormCidade;
