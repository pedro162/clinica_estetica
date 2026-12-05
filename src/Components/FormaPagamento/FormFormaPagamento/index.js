import React, { forwardRef, useImperativeHandle } from 'react';
import { Formik } from 'formik';
import { Row } from 'react-bootstrap';
import { OPERADOR_FINANCEIROALL_POST, PLANO_PAGAMENTOALL_POST } from '../../../api/endpoints/geral.js';
import { FormField, useCrudSubmit, useOptionsList, estilosCrud } from '../../Crud/index.js';
import { toOptions, YES_NO_OPTIONS } from '../../../functions/apiData.js';
import { FORMA_PAGAMENTO_ENDPOINTS } from '../Routes/index.js';
import { TIPOS, TIPOS_PAGAMENTO } from '../constants.js';

const YES_NO_FIELDS = ['hasComissao', 'hasLimiteDeCredito', 'hasAcertoCaixa', 'hasEntrada', 'hasOperadorFinanceiro'];

const idsOf = (list) => (Array.isArray(list) ? list.map(({ id }) => String(id)) : []);

const toInitialValues = (record) => ({
	name: record?.name ?? '',
	cdCobrancaTipo: record?.cdCobrancaTipo ?? '',
	tipo: record?.tipo ?? '',
	tpPagamento: record?.tpPagamento ?? '',
	hasComissao: record?.hasComissao ?? '',
	hasLimiteDeCredito: record?.hasLimiteDeCredito ?? '',
	hasAcertoCaixa: record?.hasAcertoCaixa ?? '',
	hasAcertoBalcao: record?.hasAcertoBalcao ?? 'no',
	hasEntrada: record?.hasEntrada ?? '',
	hasOperadorFinanceiro: record?.hasOperadorFinanceiro ?? '',
	operador_financeiro_id: idsOf(record?.operador_financeiro),
	plano_pagamento_id: idsOf(record?.plano_pagamento),
});

const validate = (values) => {
	const errors = {};
	const required = ['name', 'cdCobrancaTipo', 'tipo', 'tpPagamento', ...YES_NO_FIELDS];

	required.forEach((field) => {
		if (!values[field]) errors[field] = 'Obrigatório';
	});

	if (!values.plano_pagamento_id.length) {
		errors.plano_pagamento_id = 'Selecione ao menos um plano de pagamento';
	}

	if (values.hasOperadorFinanceiro === 'yes' && !values.operador_financeiro_id.length) {
		errors.operador_financeiro_id = 'Selecione ao menos um operador financeiro';
	}

	return errors;
};

const toPayload = (values) => ({
	...values,
	operador_financeiro_id: values.hasOperadorFinanceiro === 'yes' ? values.operador_financeiro_id : [],
});

const FormFormaPagamento = forwardRef(({ id, record, setCarregando, onSuccess }, ref) => {
	const formikRef = React.useRef();

	const { submit } = useCrudSubmit({
		save: FORMA_PAGAMENTO_ENDPOINTS.save,
		update: FORMA_PAGAMENTO_ENDPOINTS.update,
		id,
		setCarregando,
		onSuccess,
	});

	const operadores = useOptionsList(OPERADOR_FINANCEIROALL_POST);
	const planos = useOptionsList(PLANO_PAGAMENTOALL_POST);

	useImperativeHandle(ref, () => ({
		submitForm: () => formikRef.current && formikRef.current.handleSubmit(),
	}));

	return (
		<Formik
			innerRef={formikRef}
			initialValues={toInitialValues(record)}
			enableReinitialize={true}
			validate={validate}
			onSubmit={(values) => submit(toPayload(values))}
		>
			{({ values, handleSubmit }) => (
				<form onSubmit={handleSubmit} id="formFormaPagamento" noValidate>
					<div className={estilosCrud.formSection}>Dados básicos</div>
					<Row>
						<FormField name="name" label="Nome" required autoFocus />
						<FormField name="cdCobrancaTipo" label="Código de cobrança" required />
						<FormField name="tipo" label="Tipo" type="select" required options={toOptions(TIPOS, { labelKey: 'label', valueKey: 'value' })} />
						<FormField name="tpPagamento" label="Condição de pagamento" type="select" required options={toOptions(TIPOS_PAGAMENTO, { labelKey: 'label', valueKey: 'value' })} />
					</Row>

					<div className={estilosCrud.formSection}>Regras</div>
					<Row>
						<FormField name="hasEntrada" label="Tem entrada" type="select" required options={YES_NO_OPTIONS} />
						<FormField name="hasComissao" label="Gera comissão" type="select" required options={YES_NO_OPTIONS} />
						<FormField name="hasLimiteDeCredito" label="Controla limite de crédito" type="select" required options={YES_NO_OPTIONS} />
						<FormField name="hasAcertoCaixa" label="Tem acerto de caixa" type="select" required options={YES_NO_OPTIONS} />
					</Row>

					<div className={estilosCrud.formSection}>Vínculos</div>
					<Row>
						<FormField
							name="plano_pagamento_id"
							label="Planos de pagamento"
							type="select"
							multiple
							required
							style={{ minHeight: '7rem' }}
							help="Segure Ctrl (ou Cmd) para selecionar mais de um."
							options={toOptions(planos.list, { placeholder: null })}
						/>
						<FormField name="hasOperadorFinanceiro" label="Usa operador financeiro" type="select" required options={YES_NO_OPTIONS} />

						{values.hasOperadorFinanceiro === 'yes' && (
							<FormField
								name="operador_financeiro_id"
								label="Operadores financeiros"
								type="select"
								multiple
								required
								style={{ minHeight: '7rem' }}
								help="Segure Ctrl (ou Cmd) para selecionar mais de um."
								options={toOptions(operadores.list, { placeholder: null, getLabel: (item) => item?.pessoa?.name ?? `#${item?.id}` })}
							/>
						)}
					</Row>
				</form>
			)}
		</Formik>
	);
});

export default FormFormaPagamento;
