import React, { forwardRef, useImperativeHandle } from 'react';
import { Formik, useFormikContext } from 'formik';
import { Row } from 'react-bootstrap';
import { FormField, useCrudSubmit, LookupField, useOptionsList, useRecord, estilosCrud } from '../../Crud/index.js';
import { CLIENTES_ALL_POST, FILIAIS_ALL_POST } from '../../../api/endpoints/geral.js';
import { toOptions } from '../../../functions/apiData.js';
import { FORMAT_MONEY } from '../../../functions/index.js';
import Clientes from '../../Clientes/index.js';
import Filial from '../../Filial/index.js';
import CaixaSelectField from '../../Caixa/CaixaSelectField.js';
import { FORMA_PAGAMENTO_ENDPOINTS } from '../../FormaPagamento/Routes/index.js';
import { CONTAS_PAGAR_ENDPOINTS } from '../Routes/index.js';
import { CATEGORIA_OPTIONS, toNumber, round2 } from '../constants.js';

const isBlank = (value) => String(value ?? '').trim() === '';
const toDateInput = (value) => (value ? String(value).slice(0, 10) : '');

const PAGAR_AGORA_OPTIONS = [
    { label: 'Não, lançar para pagar depois', value: 'no' },
    { label: 'Sim, pagar agora (à vista)', value: 'yes' },
];

export const toInitialValues = (record) => ({
    pessoa_id: record?.pessoa_id ?? '',
    filial_id: record?.filial_id ?? '',
    categoria: record?.categoria ?? '',
    vrLiquido: record?.vrLiquido ?? '',
    dtVencimento: toDateInput(record?.dtVencimento),
    documento: record?.documento ?? '',
    forma_pagamento_id: record?.forma_pagamento_id ?? '',
    plano_pagamento_id: record?.plano_pagamento_id ?? '',
    operador_financeiro_id: record?.operador_financeiro_id ?? '',
    descricao: record?.descricao ?? '',
    pagar_agora: 'no',
    caixa_id: '',
});

/** Espelha StoreAccountPayableRequest / UpdateAccountPayableRequest. */
export const validate = (values) => {
    const errors = {};

    ['pessoa_id', 'filial_id', 'categoria', 'forma_pagamento_id', 'plano_pagamento_id', 'dtVencimento'].forEach((field) => {
        if (isBlank(values[field])) errors[field] = 'Obrigatório';
    });

    const descricao = String(values.descricao ?? '').trim();
    if (descricao.length < 2) errors.descricao = 'Informe a descrição (mín. 2 caracteres)';
    else if (descricao.length > 255) errors.descricao = 'Máximo de 255 caracteres';

    if (isBlank(values.vrLiquido)) errors.vrLiquido = 'Obrigatório';
    else if (!(toNumber(values.vrLiquido) > 0)) errors.vrLiquido = 'Informe um valor maior que zero';

    if (values.pagar_agora === 'yes' && isBlank(values.caixa_id)) errors.caixa_id = 'Escolha o caixa de onde o valor sai';

    return errors;
};

/** Envia somente campos preenchidos; o valor bruto acompanha o líquido. */
export const toPayload = (values, id) => {
    const { pagar_agora: pagarAgora, caixa_id: caixaId, ...fields } = values;
    const payload = Object.fromEntries(Object.entries(fields).filter(([, value]) => !isBlank(value)));

    payload.vrLiquido = round2(values.vrLiquido);
    payload.vrBruto = payload.vrLiquido;
    payload.descricao = String(values.descricao).trim();

    if (!id) {
        payload.dtVencimentoOriginal = values.dtVencimento;
        if (pagarAgora === 'yes') payload.caixa_id = caixaId;
    }

    return payload;
};

/**
 * Forma, plano e operador de pagamento.
 * Planos e operadores vêm do cadastro da forma de pagamento escolhida.
 * No lançamento, mostra quantas contas o plano vai gerar.
 */
const PagamentoFields = ({ isNew }) => {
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

    const plano = planos.find((item) => String(item.id) === String(values.plano_pagamento_id));
    const parcelas = values.pagar_agora === 'yes' ? 1 : Math.max(1, Number(plano?.qtdParcelas) || 1);
    const valorParcela = parcelas > 0 ? round2(toNumber(values.vrLiquido) / parcelas) : 0;
    const resumo = isNew && plano && parcelas > 1 && toNumber(values.vrLiquido) > 0
        ? `Serão geradas ${parcelas} contas de aproximadamente ${FORMAT_MONEY(valorParcela)} (a primeira vence na data informada).`
        : undefined;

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
                help={semPlanos ? 'Vincule um plano a esta forma em Financeiro › Formas de pagamento.' : resumo}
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

const PagarAgoraFields = () => {
    const { values } = useFormikContext();

    return (
        <>
            <div className={estilosCrud.formSection}>Pagamento</div>
            <Row>
                <FormField
                    name="pagar_agora"
                    label="Pagar agora?"
                    type="select"
                    md={6}
                    options={PAGAR_AGORA_OPTIONS}
                    help={values.pagar_agora === 'yes' ? 'A conta é lançada em parcela única e já sai do caixa.' : undefined}
                />
                {values.pagar_agora === 'yes' && <CaixaSelectField required md={6} />}
            </Row>
        </>
    );
};

const FormContasPagar = forwardRef(({ id, record, setCarregando, onSuccess }, ref) => {
    const formikRef = React.useRef();
    const isNew = !id;
    const { submit } = useCrudSubmit({
        save: CONTAS_PAGAR_ENDPOINTS.save,
        update: CONTAS_PAGAR_ENDPOINTS.update,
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
                <form onSubmit={handleSubmit} id="FormContasPagar" noValidate>
                    <Row>
                        <LookupField
                            name="pessoa_id"
                            label="Fornecedor / favorecido"
                            required
                            displayValue={record?.pessoa?.name ?? record?.name}
                            fetchOptions={CLIENTES_ALL_POST}
                            searchComponent={Clientes}
                            modalTitle="Escolha o fornecedor"
                        />
                        <LookupField
                            name="filial_id"
                            label="Filial"
                            required
                            displayValue={record?.name_filial ?? record?.filial?.pessoa?.name ?? record?.filial?.name}
                            fetchOptions={FILIAIS_ALL_POST}
                            searchComponent={Filial}
                            modalTitle="Escolha a filial"
                        />
                    </Row>

                    <div className={estilosCrud.formSection}>Despesa</div>
                    <Row>
                        <FormField name="categoria" label="Categoria" type="select" required md={4} options={CATEGORIA_OPTIONS} />
                        <FormField name="vrLiquido" label="Valor total" type="money" min="0" required md={4} />
                        <FormField
                            name="dtVencimento"
                            label={isNew ? 'Vencimento (1ª parcela)' : 'Vencimento'}
                            type="date"
                            required
                            md={4}
                        />
                        <PagamentoFields isNew={isNew} />
                        <FormField name="documento" label="Documento (NF, boleto...)" maxLength={255} md={4} />
                        <FormField name="descricao" label="Descrição / histórico" type="textarea" required maxLength={255} md={12} />
                    </Row>

                    {isNew && <PagarAgoraFields />}
                </form>
            )}
        </Formik>
    );
});

export default FormContasPagar;
