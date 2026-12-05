import React, { forwardRef, useImperativeHandle } from 'react';
import { Formik } from 'formik';
import { Row } from 'react-bootstrap';
import { CLIENTES_ALL_POST, FILIAIS_ALL_POST } from '../../../api/endpoints/geral.js';
import { FormField, LookupField, useCrudSubmit, estilosCrud } from '../../Crud/index.js';
import { YES_NO_OPTIONS } from '../../../functions/apiData.js';
import Clientes from '../../Clientes/index.js';
import Filial from '../../Filial/index.js';
import { OPERADOR_FINANCEIRO_ENDPOINTS } from '../Routes/index.js';

const LOCAL_ATUALIZACAO_OPTIONS = [
	{ label: 'Selecione...', value: '' },
	{ label: 'Banco', value: 'banco' },
	{ label: 'Empresa', value: 'empresa' },
];

const toInitialValues = (record) => ({
	pessoa_id: record?.pessoa_id ?? '',
	filial_id: record?.filial_id ?? '',
	qtdDiasProtesto: record?.qtdDiasProtesto ?? '',
	vrTarifa: record?.vrTarifa ?? '',
	nrRemessaAtual: record?.nrRemessaAtual ?? '',
	nrNossoNumero: record?.nrNossoNumero ?? '',
	vrPorcentagemDesconto: record?.vrPorcentagemDesconto ?? '',
	vrDesconto: record?.vrDesconto ?? '',
	tpLocalAtualizacaoBoleto: record?.tpLocalAtualizacaoBoleto ?? '',
	isPadrao: record?.isPadrao ?? '',
	isLiberado: record?.isLiberado ?? '',
	isAssumeDuplicata: record?.isAssumeDuplicata ?? '',
});

const isEmpty = (value) => value === '' || value === null || value === undefined;

/** Regras alinhadas com StoreFinancialOperatorRequest da API. */
const validate = (values) => {
	const errors = {};

	['pessoa_id', 'filial_id', 'tpLocalAtualizacaoBoleto', 'isPadrao', 'isLiberado', 'isAssumeDuplicata'].forEach((field) => {
		if (isEmpty(values[field])) errors[field] = 'Obrigatório';
	});

	const number = (field, { required = false, integer = false, min = 0, max } = {}) => {
		const raw = values[field];
		if (isEmpty(raw)) {
			if (required) errors[field] = 'Obrigatório';
			return;
		}

		const value = Number(raw);
		if (Number.isNaN(value) || (integer && !Number.isInteger(value))) {
			errors[field] = integer ? 'Informe um número inteiro' : 'Informe um número válido';
		} else if (value < min) {
			errors[field] = `Não pode ser menor que ${min}`;
		} else if (max !== undefined && value > max) {
			errors[field] = `Não pode ser maior que ${max}`;
		}
	};

	number('vrTarifa', { required: true });
	number('vrDesconto', { required: true });
	number('vrPorcentagemDesconto', { required: true, max: 100 });
	number('qtdDiasProtesto', { required: true, integer: true, max: 1000 });
	number('nrRemessaAtual', { integer: true });
	number('nrNossoNumero', { integer: true });

	return errors;
};

/** Campos opcionais vazios vão como null (a API aceita nullable). */
const toPayload = (values) => ({
	...values,
	nrRemessaAtual: isEmpty(values.nrRemessaAtual) ? null : values.nrRemessaAtual,
	nrNossoNumero: isEmpty(values.nrNossoNumero) ? null : values.nrNossoNumero,
});

const FormOperadorFinanceiro = forwardRef(({ id, record, setCarregando, onSuccess }, ref) => {
	const formikRef = React.useRef();
	const { submit } = useCrudSubmit({
		save: OPERADOR_FINANCEIRO_ENDPOINTS.save,
		update: OPERADOR_FINANCEIRO_ENDPOINTS.update,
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
			onSubmit={(values) => submit(toPayload(values))}
		>
			{({ handleSubmit }) => (
				<form onSubmit={handleSubmit} id="formOperadorFinanceiro" noValidate>
					<div className={estilosCrud.formSection}>Identificação</div>
					<Row>
						<LookupField
							name="pessoa_id"
							label="Pessoa"
							required
							displayValue={record?.pessoa?.name}
							fetchOptions={CLIENTES_ALL_POST}
							searchComponent={Clientes}
							modalTitle="Escolha uma pessoa"
						/>
						<LookupField
							name="filial_id"
							label="Filial"
							required
							displayValue={record?.filial?.name_filial}
							fetchOptions={FILIAIS_ALL_POST}
							searchComponent={Filial}
							modalTitle="Escolha uma filial"
						/>
					</Row>

					<div className={estilosCrud.formSection}>Valores</div>
					<Row>
<<<<<<< HEAD
						<FormField name="vrTarifa" label="Valor da tarifa" type="number" step="0.01" min={0} required md={4} />
						<FormField name="vrDesconto" label="Valor de desconto" type="number" step="0.01" min={0} required md={4} />
						<FormField name="vrPorcentagemDesconto" label="Desconto (%)" type="number" step="0.01" min={0} max={100} required md={4} />
=======
						<FormField name="vrTarifa" label="Valor da tarifa" type="money" min={0} required md={4} />
						<FormField name="vrDesconto" label="Valor de desconto" type="money" min={0} required md={4} />
						<FormField name="vrPorcentagemDesconto" label="Desconto" type="percent" min={0} max={100} required md={4} />
>>>>>>> master
					</Row>

					<div className={estilosCrud.formSection}>Boletos</div>
					<Row>
						<FormField name="nrRemessaAtual" label="Remessa atual" type="number" min={0} md={4} />
						<FormField name="nrNossoNumero" label="Nosso número atual" type="number" min={0} md={4} />
						<FormField name="qtdDiasProtesto" label="Dias para protesto" type="number" min={0} max={1000} required md={4} />
						<FormField name="tpLocalAtualizacaoBoleto" label="Local de atualização dos boletos" type="select" required options={LOCAL_ATUALIZACAO_OPTIONS} />
						<FormField name="isAssumeDuplicata" label="Assume duplicata" type="select" required options={YES_NO_OPTIONS} />
					</Row>

					<div className={estilosCrud.formSection}>Situação</div>
					<Row>
						<FormField name="isPadrao" label="Operador padrão" type="select" required options={YES_NO_OPTIONS} />
						<FormField name="isLiberado" label="Liberado para uso" type="select" required options={YES_NO_OPTIONS} />
					</Row>
				</form>
			)}
		</Formik>
	);
});

export default FormOperadorFinanceiro;
