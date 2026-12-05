import React, { forwardRef, useImperativeHandle } from 'react';
import { Formik } from 'formik';
import { Row } from 'react-bootstrap';
import { FormField, LookupField, useCrudSubmit, useOptionsList, estilosCrud } from '../../Crud/index.js';
import { CLIENTES_ALL_POST, FILIAIS_ALL_POST, PROFISSIONAIS_ALL_POST } from '../../../api/endpoints/geral.js';
import { YES_NO_OPTIONS, toOptions } from '../../../functions/apiData.js';
import Clientes from '../../Clientes/index.js';
import Filial from '../../Filial/index.js';
import Profissionais from '../../Profissionais/index.js';
import { CONSTRUTOR_FICHA_ENDPOINTS } from '../../ConstrutorFicha/Routes/index.js';
import { CLIENTES_FICHAS_ENDPOINTS } from '../Routes/index.js';
import Questionario from './Questionario.js';

/** resposta[] da API -> { [chave_do_item]: valor } */
const respostasToForm = (respostas = []) => Object.fromEntries(
    (respostas ?? [])
        .filter((resposta) => resposta?.formitem?.name)
        .map((resposta) => [resposta.formitem.name, resposta.resposta ?? ''])
);

const toInitialValues = (record, initialValues = {}) => ({
    pessoa_id: record?.pessoa_id ?? '',
    filial_id: record?.filial_id ?? '',
    profissional_id: record?.profissional_id ?? '',
    formulario_id: record?.formulario_id ?? record?.formulario?.id ?? '',
    sigiloso: record?.sigiloso ?? 'no',
    name_pessoa_contato: record?.name_pessoa_contato ?? '',
    observacao: record?.observacao ?? '',
    respostas: respostasToForm(record?.resposta),
    ...initialValues,
});

const isBlank = (value) => String(value ?? '').trim() === '';

/** A API exige pessoa, profissional, filial e ficha (PessoaFichaHelper). */
const validate = (values) => {
    const errors = {};
    ['pessoa_id', 'filial_id', 'profissional_id', 'formulario_id'].forEach((field) => {
        if (isBlank(values[field])) errors[field] = 'Obrigatório';
    });
    return errors;
};

const toPayload = ({ respostas, ...values }) => ({
    ...values,
    observacao: values.observacao || null,
    name_pessoa_contato: values.name_pessoa_contato || null,
    is_orcamento: false,
    questionario: Object.fromEntries(
        Object.entries(respostas || {}).map(([name, value]) => [name, { key: null, name, value }])
    ),
});

const FormClientesFichas = forwardRef(({ id, record, setCarregando, onSuccess, initialValues }, ref) => {
    const formikRef = React.useRef();
    const fichas = useOptionsList(CONSTRUTOR_FICHA_ENDPOINTS.all);
    const { submit } = useCrudSubmit({
        save: CLIENTES_FICHAS_ENDPOINTS.save,
        update: CLIENTES_FICHAS_ENDPOINTS.update,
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
            initialValues={toInitialValues(record, initialValues)}
            enableReinitialize={true}
            validate={validate}
            onSubmit={(values) => submit(toPayload(values))}
        >
            {({ handleSubmit, values, setFieldValue }) => (
                <form onSubmit={handleSubmit} id="FormClientesFichas" noValidate>
                    <div className={estilosCrud.formSection}>Identificação</div>
                    <Row>
                        <LookupField
                            name="pessoa_id"
                            label="Cliente"
                            required
                            displayValue={record?.pessoa?.name}
                            fetchOptions={CLIENTES_ALL_POST}
                            searchComponent={Clientes}
                            modalTitle="Escolha o cliente"
                        />
                        <LookupField
                            name="profissional_id"
                            label="Profissional"
                            required
                            displayValue={record?.profissional?.pessoa?.name}
                            fetchOptions={PROFISSIONAIS_ALL_POST}
                            searchComponent={Profissionais}
                            modalTitle="Escolha o profissional"
                        />
                        <LookupField
                            name="filial_id"
                            label="Filial"
                            required
                            fetchOptions={FILIAIS_ALL_POST}
                            searchComponent={Filial}
                            modalTitle="Escolha a filial"
                        />
                        <FormField
                            name="formulario_id"
                            label="Ficha"
                            type="select"
                            required
                            md={4}
                            options={toOptions(fichas.list)}
                            disabled={fichas.loading || Boolean(id)}
                            onChange={({ target }) => {
                                setFieldValue('formulario_id', target.value);
                                setFieldValue('respostas', {});
                            }}
                        />
                        <FormField name="sigiloso" label="Sigilosa" type="select" options={YES_NO_OPTIONS} md={2} />
                        <FormField name="name_pessoa_contato" label="Pessoa de contato" maxLength={255} />
                        <FormField name="observacao" label="Observação" maxLength={255} />
                    </Row>

                    <Questionario formularioId={values.formulario_id} />
                </form>
            )}
        </Formik>
    );
});

export default FormClientesFichas;
