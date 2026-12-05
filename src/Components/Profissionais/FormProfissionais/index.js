import React, { forwardRef, useImperativeHandle } from 'react';
import { Formik } from 'formik';
import { Row } from 'react-bootstrap';
import { FormField, useCrudSubmit, LookupField, useOptionsList, estilosCrud } from '../../Crud/index.js';
import { CLIENTES_ALL_POST, FILIAIS_ALL_POST } from '../../../api/endpoints/geral.js';
import { toOptions } from '../../../functions/apiData.js';
import Clientes from '../../Clientes/index.js';
import Filial from '../../Filial/index.js';
import { ESPECIALIDADE_ENDPOINTS } from '../../EspecialidadeProfissional/Routes/index.js';
import { PROFISSIONAIS_ENDPOINTS } from '../Routes/index.js';

const toInitialValues = (record) => ({
    filial_id: record?.filial_id ?? '',
    pessoa_id: record?.pessoa_id ?? '',
    especialidade_id: record?.especialidade?.[0]?.id ?? '',
    nr_doc: record?.especialidade?.[0]?.pivot?.nr_doc ?? '',
    org_expedidor: record?.especialidade?.[0]?.pivot?.org_expedidor ?? '',
    dt_emiss_doc: record?.especialidade?.[0]?.pivot?.dt_emiss_doc ?? '',
    dt_vencimento_doc: record?.especialidade?.[0]?.pivot?.dt_vencimento_doc ?? '',
});

const isBlank = (value) => String(value ?? '').trim() === '';

/** A API (ProfissionalController) exige pessoa e filial; a especialidade é opcional. */
const validate = (values) => {
    const errors = {};

    ['filial_id', 'pessoa_id'].forEach((field) => {
        if (isBlank(values[field])) errors[field] = 'Obrigatório';
    });

    if (values.dt_emiss_doc && values.dt_vencimento_doc && values.dt_vencimento_doc < values.dt_emiss_doc) {
        errors.dt_vencimento_doc = 'O vencimento deve ser posterior à emissão';
    }

    return errors;
};

const FormProfissionais = forwardRef(({ id, record, setCarregando, onSuccess }, ref) => {
    const formikRef = React.useRef();
    const especialidades = useOptionsList(ESPECIALIDADE_ENDPOINTS.all);
    const { submit } = useCrudSubmit({
        save: PROFISSIONAIS_ENDPOINTS.save,
        update: PROFISSIONAIS_ENDPOINTS.update,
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
                dt_emiss_doc: values.dt_emiss_doc || null,
                dt_vencimento_doc: values.dt_vencimento_doc || null,
            })}
        >
            {({ handleSubmit }) => (
                <form onSubmit={handleSubmit} id="FormProfissionais" noValidate>
                    <div className={estilosCrud.formSection}>Identificação</div>
                    <Row>
                        <LookupField
                            name="filial_id"
                            label="Filial"
                            required
                            fetchOptions={FILIAIS_ALL_POST}
                            searchComponent={Filial}
                            modalTitle="Escolha uma filial"
                        />
                        <LookupField
                            name="pessoa_id"
                            label="Profissional (pessoa)"
                            required
                            displayValue={record?.pessoa?.name}
                            fetchOptions={CLIENTES_ALL_POST}
                            searchComponent={Clientes}
                            modalTitle="Escolha a pessoa"
                        />
                    </Row>

                    <div className={estilosCrud.formSection}>Especialidade</div>
                    <Row>
                        <FormField
                            name="especialidade_id"
                            label="Especialidade"
                            type="select"
                            options={toOptions(especialidades.list)}
                            disabled={especialidades.loading}
                        />
                        <FormField name="nr_doc" label="Documento (registro profissional)" md={3} />
                        <FormField name="org_expedidor" label="Órgão expedidor" md={3} />
                        <FormField name="dt_emiss_doc" label="Data de emissão" type="date" md={3} />
                        <FormField name="dt_vencimento_doc" label="Data de vencimento" type="date" md={3} />
                    </Row>
                </form>
            )}
        </Formik>
    );
});

export default FormProfissionais;
