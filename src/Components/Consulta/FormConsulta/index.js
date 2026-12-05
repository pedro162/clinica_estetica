import React, { forwardRef, useImperativeHandle } from 'react';
import { Formik } from 'formik';
import { Row } from 'react-bootstrap';
import { FormField, LookupField, useCrudSubmit, estilosCrud } from '../../Crud/index.js';
import { CLIENTES_ALL_POST, FILIAIS_ALL_POST, PROFISSIONAIS_ALL_POST } from '../../../api/endpoints/geral.js';
import Clientes from '../../Clientes/index.js';
import Filial from '../../Filial/index.js';
import Profissionais from '../../Profissionais/index.js';
import { TIPO_ATENDIMENTO_OPTIONS, PRIORIDADE_OPTIONS } from '../constants.js';
import { CONSULTA_ENDPOINTS } from '../Routes/index.js';

const toTime = (value) => (value ? String(value).slice(0, 5) : '');
const toDate = (value) => (value ? String(value).slice(0, 10) : '');

const toInitialValues = (record, initialValues = {}) => ({
    pessoa_id: record?.pessoa_id ?? '',
    name_atendido: record?.name_atendido ?? '',
    filial_id: record?.filial_id ?? '',
    profissional_id: record?.profissional_id ?? '',
    tipo: record?.tipo ?? 'consulta',
    prioridade: record?.prioridade ?? 'normal',
    dt_inicio: toDate(record?.dt_inicio),
    hr_inicio: toTime(record?.hr_inicio),
    dt_fim: toDate(record?.dt_fim),
    hr_fim: toTime(record?.hr_fim),
    historico: record?.historico ?? '',
    ...initialValues,
});

const isBlank = (value) => String(value ?? '').trim() === '';

/** Regras alinhadas com AtendimentoController::validaRequest da API. */
const validate = (values) => {
    const errors = {};

    ['pessoa_id', 'filial_id', 'profissional_id', 'prioridade', 'dt_inicio', 'hr_inicio', 'historico'].forEach((field) => {
        if (isBlank(values[field])) errors[field] = 'Obrigatório';
    });

    if (!errors.historico && values.historico.trim().length < 2) errors.historico = 'Informe pelo menos 2 caracteres';

    if (values.dt_fim && values.dt_inicio && values.dt_fim < values.dt_inicio) {
        errors.dt_fim = 'Deve ser igual ou posterior à data de início';
    } else if (values.dt_fim && values.dt_fim === values.dt_inicio && values.hr_fim && values.hr_inicio && values.hr_fim < values.hr_inicio) {
        errors.hr_fim = 'Deve ser posterior ao horário de início';
    }

    return errors;
};

/** A API lê todas as chaves no cadastro: opcionais vazios vão como null. */
const toPayload = (values) => ({
    ...values,
    name: values.name_atendido || null,
    name_atendido: values.name_atendido || null,
    dt_fim: values.dt_fim || null,
    hr_fim: values.hr_fim || null,
});

const FormConsulta = forwardRef(({ id, record, setCarregando, onSuccess, initialValues }, ref) => {
    const formikRef = React.useRef();
    const { submit } = useCrudSubmit({
        save: CONSULTA_ENDPOINTS.save,
        update: CONSULTA_ENDPOINTS.update,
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
            {({ handleSubmit }) => (
                <form onSubmit={handleSubmit} id="FormConsulta" noValidate>
                    <div className={estilosCrud.formSection}>Cliente</div>
                    <Row>
                        <LookupField
                            name="pessoa_id"
                            label="Cliente"
                            required
                            displayValue={record?.name_pessoa}
                            fetchOptions={CLIENTES_ALL_POST}
                            searchComponent={Clientes}
                            modalTitle="Escolha o cliente"
                        />
                        <FormField name="name_atendido" label="Pessoa atendida" maxLength={255} help="Preencha se for diferente do cliente" />
                    </Row>

                    <div className={estilosCrud.formSection}>Atendimento</div>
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
                        <LookupField
                            name="filial_id"
                            label="Filial"
                            required
                            fetchOptions={FILIAIS_ALL_POST}
                            searchComponent={Filial}
                            modalTitle="Escolha a filial"
                        />
                        <FormField name="tipo" label="Tipo" type="select" options={TIPO_ATENDIMENTO_OPTIONS} md={3} />
                        <FormField name="prioridade" label="Prioridade" type="select" required options={PRIORIDADE_OPTIONS} md={3} />
                        <FormField name="dt_inicio" label="Data de início" type="date" required md={3} />
                        <FormField name="hr_inicio" label="Horário de início" type="time" required md={3} />
                        <FormField name="dt_fim" label="Data de término" type="date" md={3} />
                        <FormField name="hr_fim" label="Horário de término" type="time" md={3} />
                        <FormField name="historico" label="Observação" type="textarea" required maxLength={255} md={12} />
                    </Row>
                </form>
            )}
        </Formik>
    );
});

export default FormConsulta;
