import React, { forwardRef, useImperativeHandle } from 'react';
import { Formik, useFormikContext } from 'formik';
import { Row } from 'react-bootstrap';
import { FormField, useCrudSubmit, LookupField, useOptionsList, useRecord, estilosCrud } from '../../Crud/index.js';
import { CLIENTES_ALL_POST, FILIAIS_ALL_POST } from '../../../api/endpoints/geral.js';
import { toOptions } from '../../../functions/apiData.js';
import Clientes from '../../Clientes/index.js';
import Filial from '../../Filial/index.js';
import { FORMA_PAGAMENTO_ENDPOINTS } from '../../FormaPagamento/Routes/index.js';
import { CONTAS_RECEBER_ENDPOINTS } from '../Routes/index.js';
import { toNumber } from '../constants.js';

const isBlank = (value) => String(value ?? '').trim() === '';
const toDateInput = (value) => (value ? String(value).slice(0, 10) : '');

const toInitialValues = (record, initialValues = {}) => ({
    filial_id: record?.filial_id ?? '',
    pessoa_id: record?.pessoa_id ?? '',
    vrLiquido: record?.vrLiquido ?? '',
    forma_pagamento_id: record?.forma_pagamento_id ?? '',
    plano_pagamento_id: record?.plano_pagamento_id ?? '',
    operador_financeiro_id: record?.operador_financeiro_id ?? '',
    dtVencimento: toDateInput(record?.dtVencimento),
    documento: record?.documento ?? '',
    descricao: record?.descricao ?? '',
    // Origem do lançamento (ex.: 'atendimentos' + id). Vazios não são enviados (toPayload).
    referencia: '',
    referencia_id: '',
    ...initialValues,
});

/** Regras de negócio do lançamento (a API aceita tudo como "sometimes"). */
const validate = (values) => {
    const errors = {};

    ['filial_id', 'pessoa_id', 'forma_pagamento_id', 'plano_pagamento_id', 'dtVencimento', 'descricao'].forEach((field) => {
        if (isBlank(values[field])) errors[field] = 'Obrigatório';
    });

    if (isBlank(values.vrLiquido)) errors.vrLiquido = 'Obrigatório';
    else if (!(toNumber(values.vrLiquido) > 0)) errors.vrLiquido = 'Informe um valor maior que zero';

    return errors;
};

/** Envia somente campos preenchidos; o valor bruto acompanha o líquido. */
const toPayload = (values, id) => {
    const payload = Object.fromEntries(Object.entries(values).filter(([, value]) => !isBlank(value)));

    payload.vrLiquido = toNumber(values.vrLiquido);
    payload.vrBruto = payload.vrLiquido;
    if (!id) payload.dtVencimentoOriginal = values.dtVencimento;

    return payload;
};

/**
 * Forma, plano e operador de pagamento.
 * Planos e operadores vêm do cadastro da forma de pagamento escolhida.
 */
const PagamentoFields = () => {
    const { values, setFieldValue } = useFormikContext();
    const formas = useOptionsList(FORMA_PAGAMENTO_ENDPOINTS.all);
    const { record: forma, loading } = useRecord(FORMA_PAGAMENTO_ENDPOINTS.one, values.forma_pagamento_id);
    const planos = Array.isArray(forma?.plano_pagamento) ? forma.plano_pagamento : [];
    const operadores = Array.isArray(forma?.operador_financeiro) ? forma.operador_financeiro : [];
    const usaOperador = forma?.hasOperadorFinanceiro === 'yes' || operadores.length > 0;
    const semPlanos = Boolean(values.forma_pagamento_id) && !loading && Boolean(forma) && planos.length === 0;
    const placeholderPlano = !values.forma_pagamento_id ? 'Escolha a forma primeiro'
        : loading ? 'Carregando planos...'
            : semPlanos ? 'Nenhum plano vinculado' : 'Selecione...';

    const onChangeForma = (ev) => {
        setFieldValue('forma_pagamento_id', ev.target.value);
        setFieldValue('plano_pagamento_id', '');
        setFieldValue('operador_financeiro_id', '');
    };

    return (
        <>
            <FormField
                name="forma_pagamento_id"
                label="Forma de pagamento"
                type="select"
                required
                md={4}
                options={toOptions(formas.list)}
                disabled={formas.loading}
                onChange={onChangeForma}
            />
            <FormField
                name="plano_pagamento_id"
                label="Plano de pagamento"
                type="select"
                required
                md={4}
                options={toOptions(planos, { placeholder: placeholderPlano })}
                disabled={!values.forma_pagamento_id || loading || semPlanos}
                help={semPlanos ? 'Vincule um plano a esta forma em Financeiro › Formas de pagamento.' : undefined}
            />
            {usaOperador && (
                <FormField
                    name="operador_financeiro_id"
                    label="Operador financeiro"
                    type="select"
                    md={4}
                    options={toOptions(operadores)}
                    disabled={loading}
                />
            )}
        </>
    );
};

/**
 * `initialValues` pré-preenche o cadastro (ex.: cobrança gerada a partir de um atendimento)
 * e `displayValues` traz os nomes exibidos nos campos de busca: { pessoa, filial }.
 */
const FormContasReceber = forwardRef(({ id, record, setCarregando, onSuccess, initialValues, displayValues = {} }, ref) => {
    const formikRef = React.useRef();
    const { submit } = useCrudSubmit({
        save: CONTAS_RECEBER_ENDPOINTS.save,
        update: CONTAS_RECEBER_ENDPOINTS.update,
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
            onSubmit={(values) => submit(toPayload(values, id))}
        >
            {({ handleSubmit }) => (
                <form onSubmit={handleSubmit} id="FormContasReceber" noValidate>
                    <Row>
                        <LookupField
                            name="pessoa_id"
                            label="Cliente"
                            required
                            displayValue={record?.pessoa?.name ?? record?.name ?? displayValues.pessoa}
                            fetchOptions={CLIENTES_ALL_POST}
                            searchComponent={Clientes}
                            modalTitle="Escolha o cliente"
                        />
                        <LookupField
                            name="filial_id"
                            label="Filial"
                            required
                            displayValue={record?.name_filial ?? record?.filial?.name ?? displayValues.filial}
                            fetchOptions={FILIAIS_ALL_POST}
                            searchComponent={Filial}
                            modalTitle="Escolha a filial"
                        />
                    </Row>

                    <div className={estilosCrud.formSection}>Cobrança</div>
                    <Row>
                        <FormField name="vrLiquido" label="Valor" type="money" min="0" required md={4} />
                        <FormField name="dtVencimento" label="Vencimento" type="date" required md={4} />
                        <FormField name="documento" label="Documento" maxLength={255} md={4} />
                        <PagamentoFields />
                        <FormField name="descricao" label="Descrição / histórico" type="textarea" required maxLength={255} md={12} />
                    </Row>
                </form>
            )}
        </Formik>
    );
});

export default FormContasReceber;
