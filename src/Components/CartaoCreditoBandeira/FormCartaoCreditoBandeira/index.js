import React, { forwardRef, useImperativeHandle } from 'react';
import { Formik } from 'formik';
import { Row } from 'react-bootstrap';
import { FormField, useCrudSubmit } from '../../Crud/index.js';
import { YES_NO_OPTIONS } from '../../../functions/apiData.js';
import { BANDEIRA_CARTAO_ENDPOINTS } from '../Routes/index.js';

const toInitialValues = (record) => ({
	name: record?.name ?? '',
	standard: record?.standard ?? 'no',
});

const validate = (values) => {
	const errors = {};
	if (!String(values.name).trim()) errors.name = 'Obrigatório';
	if (!values.standard) errors.standard = 'Obrigatório';
	return errors;
};

const FormCartaoCreditoBandeira = forwardRef(({ id, record, setCarregando, onSuccess }, ref) => {
	const formikRef = React.useRef();
	const { submit } = useCrudSubmit({
		save: BANDEIRA_CARTAO_ENDPOINTS.save,
		update: BANDEIRA_CARTAO_ENDPOINTS.update,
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
				<form onSubmit={handleSubmit} id="formCartaoCreditoBandeira" noValidate>
					<Row>
						<FormField name="name" label="Nome" required autoFocus md={8} />
						<FormField name="standard" label="Bandeira padrão" type="select" required options={YES_NO_OPTIONS} md={4} />
					</Row>
				</form>
			)}
		</Formik>
	);
});

export default FormCartaoCreditoBandeira;
