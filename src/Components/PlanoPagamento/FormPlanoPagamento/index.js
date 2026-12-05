import React, { forwardRef, useImperativeHandle } from 'react';
import { Formik } from 'formik';
import { Row } from 'react-bootstrap';
import { FormField, useCrudSubmit, estilosCrud } from '../../Crud/index.js';
import { YES_NO_OPTIONS } from '../../../functions/apiData.js';
import { PLANO_PAGAMENTO_ENDPOINTS } from '../Routes/index.js';

const toInitialValues = (record) => ({
	name: record?.name ?? '',
	descricao: record?.descricao ?? '',
	qtdMinParcelas: record?.qtdMinParcelas ?? '',
	qtdParcelas: record?.qtdParcelas ?? '',
	qtdDiasIntervaloParcelas: record?.qtdDiasIntervaloParcelas ?? '',
	qtd_dias_pri_parcela: record?.qtd_dias_pri_parcela ?? '',
	diasmedios: record?.diasmedios ?? '',
	gerarDuplicataManual: record?.gerarDuplicataManual ?? '',
	desdobrarDuplicataManual: record?.desdobrarDuplicataManual ?? 'no',
	isAberto: record?.isAberto ?? '',
	exibe_balcao: record?.exibe_balcao ?? '',
});

/** Regras alinhadas com StorePaymentPlanRequest da API. */
const INTEGER_RULES = {
	qtdMinParcelas: [1, 100],
	qtdParcelas: [1, 100],
	diasmedios: [1, 30],
	qtd_dias_pri_parcela: [0, 100],
	qtdDiasIntervaloParcelas: [0, 100],
};

const validate = (values) => {
	const errors = {};

	['name', 'descricao', 'gerarDuplicataManual', 'isAberto', 'exibe_balcao'].forEach((field) => {
		if (!String(values[field] ?? '').trim()) errors[field] = 'Obrigatório';
	});

	Object.entries(INTEGER_RULES).forEach(([field, [min, max]]) => {
		const raw = values[field];
		const value = Number(raw);

		if (raw === '' || raw === null || raw === undefined) {
			errors[field] = 'Obrigatório';
		} else if (!Number.isInteger(value) || value < min || value > max) {
			errors[field] = `Informe um número inteiro entre ${min} e ${max}`;
		}
	});

	if (!errors.qtdMinParcelas && !errors.qtdParcelas && Number(values.qtdMinParcelas) > Number(values.qtdParcelas)) {
		errors.qtdMinParcelas = 'Não pode ser maior que a quantidade de parcelas';
	}

	return errors;
};

const FormPlanoPagamento = forwardRef(({ id, record, setCarregando, onSuccess }, ref) => {
	const formikRef = React.useRef();
	const { submit } = useCrudSubmit({
		save: PLANO_PAGAMENTO_ENDPOINTS.save,
		update: PLANO_PAGAMENTO_ENDPOINTS.update,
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
				<form onSubmit={handleSubmit} id="formPlanoPagamento" noValidate>
					<div className={estilosCrud.formSection}>Dados básicos</div>
					<Row>
						<FormField name="name" label="Nome" required autoFocus />
						<FormField name="descricao" label="Descrição" required />
					</Row>

					<div className={estilosCrud.formSection}>Parcelamento</div>
					<Row>
						<FormField name="qtdMinParcelas" label="Mínimo de parcelas" type="number" min={1} max={100} required md={4} />
						<FormField name="qtdParcelas" label="Máximo de parcelas" type="number" min={1} max={100} required md={4} />
						<FormField name="diasmedios" label="Dias médios" type="number" min={1} max={30} required md={4} />
						<FormField name="qtd_dias_pri_parcela" label="Dias para a 1ª parcela" type="number" min={0} max={100} required />
						<FormField name="qtdDiasIntervaloParcelas" label="Dias entre parcelas" type="number" min={0} max={100} required />
					</Row>

					<div className={estilosCrud.formSection}>Regras</div>
					<Row>
						<FormField name="gerarDuplicataManual" label="Gera duplicata manual" type="select" required options={YES_NO_OPTIONS} md={4} />
						<FormField name="isAberto" label="Plano aberto" type="select" required options={YES_NO_OPTIONS} md={4} />
						<FormField name="exibe_balcao" label="Exibe no balcão" type="select" required options={YES_NO_OPTIONS} md={4} />
					</Row>
				</form>
			)}
		</Formik>
	);
});

export default FormPlanoPagamento;
