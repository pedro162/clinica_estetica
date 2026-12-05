import React, { forwardRef, useImperativeHandle } from 'react';
import { Formik } from 'formik';
import { Row } from 'react-bootstrap';
import { CLIENTES_ALL_POST, FILIAIS_ALL_POST } from '../../../api/endpoints/geral.js';
import { FormField, LookupField, useCrudSubmit, estilosCrud } from '../../Crud/index.js';
import { YES_NO_OPTIONS } from '../../../functions/apiData.js';
import Clientes from '../../Clientes/index.js';
import Filial from '../../Filial/index.js';
import { VENDEDOR_ENDPOINTS } from '../Routes/index.js';
import { SITUACAO_OPTIONS, filialName } from '../constants.js';

const toInitialValues = (record) => ({
	pessoa_id: record?.pessoa_id ?? '',
	filial_id: record?.filial_id ?? '',
	metaPositivacao: record?.metaPositivacao ?? '',
	metaFaturamento: record?.metaFaturamento ?? '',
	metaMargem: record?.metaMargem ?? '',
	situacao: record?.situacao ?? 'ativo',
	acessaTodosRcas: record?.acessaTodosRcas ?? '',
});

/** Regras alinhadas com StoreSellerRequest da API. */
const validate = (values) => {
	const errors = {};

	['pessoa_id', 'filial_id', 'situacao', 'acessaTodosRcas'].forEach((field) => {
		if (!values[field]) errors[field] = 'Obrigatório';
	});

	['metaPositivacao', 'metaFaturamento', 'metaMargem'].forEach((field) => {
		const raw = values[field];
		if (raw === '' || raw === null || raw === undefined) {
			errors[field] = 'Obrigatório';
		} else if (Number.isNaN(Number(raw)) || Number(raw) < 0) {
			errors[field] = 'Informe um valor maior ou igual a zero';
		}
	});

	return errors;
};

const FormVendedor = forwardRef(({ id, record, setCarregando, onSuccess }, ref) => {
	const formikRef = React.useRef();
	const { submit } = useCrudSubmit({
		save: VENDEDOR_ENDPOINTS.save,
		update: VENDEDOR_ENDPOINTS.update,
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
				<form onSubmit={handleSubmit} id="formVendedor" noValidate>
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
							displayValue={filialName(record)}
							fetchOptions={FILIAIS_ALL_POST}
							searchComponent={Filial}
							modalTitle="Escolha uma filial"
						/>
					</Row>

					<div className={estilosCrud.formSection}>Metas</div>
					<Row>
						<FormField name="metaPositivacao" label="Meta de positivação" type="number" min={0} required md={4} />
						<FormField name="metaFaturamento" label="Meta de faturamento" type="number" step="0.01" min={0} required md={4} />
						<FormField name="metaMargem" label="Meta de margem (%)" type="number" step="0.01" min={0} required md={4} />
					</Row>

					<div className={estilosCrud.formSection}>Acesso</div>
					<Row>
						<FormField name="situacao" label="Situação" type="select" required options={SITUACAO_OPTIONS} />
						<FormField name="acessaTodosRcas" label="Visualiza outros vendedores" type="select" required options={YES_NO_OPTIONS} />
					</Row>
				</form>
			)}
		</Formik>
	);
});

export default FormVendedor;
