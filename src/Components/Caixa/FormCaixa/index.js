import React, { forwardRef, useImperativeHandle } from 'react';
import { Formik } from 'formik';
import { Row } from 'react-bootstrap';
import { FormField, useCrudSubmit, LookupField, estilosCrud } from '../../Crud/index.js';
import { FILIAIS_ALL_POST } from '../../../api/endpoints/geral.js';
import { YES_NO_OPTIONS } from '../../../functions/apiData.js';
import Filial from '../../Filial/index.js';
import { TIPO_CAIXA_OPTIONS, STATUS_BLOQUEIO_OPTIONS } from '../constants.js';
import { CAIXA_ENDPOINTS } from '../Routes/index.js';

const toPayload = (values, id) => {
    const payload = {
        ...values,
        vrMin: isBlankValue(values.vrMin) ? 0 : values.vrMin,
        vrMax: isBlankValue(values.vrMax) ? 0 : values.vrMax,
    };

    if (id) delete payload.vrSaldo;
    else payload.vrSaldo = isBlankValue(values.vrSaldo) ? 0 : values.vrSaldo;

    return payload;
};

const isBlankValue = (value) => String(value ?? '').trim() === '';

const toInitialValues = (record) => ({
    name: record?.name ?? '',
    type: record?.type ?? '',
    filial_id: record?.filial_id ?? '',
    aceita_transferencia: record?.aceita_transferencia ?? '',
    status_bloqueio: record?.status_bloqueio ?? 'liberado',
    vrMin: record?.vrMin ?? '',
    vrMax: record?.vrMax ?? '',
    vrSaldo: record?.vrSaldo ?? 0,
});

const isBlank = (value) => String(value ?? '').trim() === '';

/** Regras alinhadas com StoreCashierRequest da API. */
const validate = (values) => {
    const errors = {};

    ['name', 'type', 'filial_id', 'aceita_transferencia', 'status_bloqueio'].forEach((field) => {
        if (isBlank(values[field])) errors[field] = 'Obrigatório';
    });

    ['vrMin', 'vrMax', 'vrSaldo'].forEach((field) => {
        if (!isBlank(values[field]) && (Number.isNaN(Number(values[field])) || Number(values[field]) < 0)) {
            errors[field] = 'Informe um valor maior ou igual a zero';
        }
    });
    if (!errors.vrMin && !errors.vrMax && !isBlank(values.vrMin) && !isBlank(values.vrMax) && Number(values.vrMin) > Number(values.vrMax)) {
        errors.vrMax = 'Deve ser maior ou igual ao valor mínimo';
    }

    return errors;
};

const FormCaixa = forwardRef(({ id, record, setCarregando, onSuccess }, ref) => {
    const formikRef = React.useRef();
    const { submit } = useCrudSubmit({
        save: CAIXA_ENDPOINTS.save,
        update: CAIXA_ENDPOINTS.update,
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
            onSubmit={(values) => submit(toPayload(values, id))}
        >
            {({ handleSubmit }) => (
                <form onSubmit={handleSubmit} id="FormCaixa" noValidate>
                    <div className={estilosCrud.formSection}>Identificação</div>
                    <Row>
                        <FormField name="name" label="Nome" required autoFocus maxLength={255} />
                        <FormField name="type" label="Tipo" type="select" required options={TIPO_CAIXA_OPTIONS} md={3} />
                        <FormField name="status_bloqueio" label="Situação" type="select" required options={STATUS_BLOQUEIO_OPTIONS} md={3} />
                        <LookupField
                            name="filial_id"
                            label="Filial"
                            required
                            displayValue={record?.filial?.name_filial}
                            fetchOptions={FILIAIS_ALL_POST}
                            searchComponent={Filial}
                            modalTitle="Escolha uma filial"
                        />
                        <FormField name="aceita_transferencia" label="Aceita transferência" type="select" required options={YES_NO_OPTIONS} />
                    </Row>

                    <div className={estilosCrud.formSection}>Valores</div>
                    <Row>
                        <FormField name="vrMin" label="Valor mínimo (R$)" type="number" min={0} step="0.01" md={4} />
                        <FormField name="vrMax" label="Valor máximo (R$)" type="number" min={0} step="0.01" md={4} />
                        <FormField
                            name="vrSaldo"
                            label="Saldo inicial (R$)"
                            type="number"
                            min={0}
                            step="0.01"
                            md={4}
                            disabled={Boolean(id)}
                            help={id ? 'O saldo é atualizado pelas movimentações.' : undefined}
                        />
                    </Row>
                </form>
            )}
        </Formik>
    );
});

export default FormCaixa;
