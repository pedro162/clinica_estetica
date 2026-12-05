import React, { forwardRef, useImperativeHandle } from 'react';
import { Formik } from 'formik';
import { Row } from 'react-bootstrap';
import { FormField, useCrudSubmit } from '../../Crud/index.js';
import { OS_MOTIVO_CANCELAMENTO_ENDPOINTS } from '../Routes/index.js';

const validate = (values) => {
	const errors = {};
	if (!String(values.motivo ?? '').trim()) errors.motivo = 'Obrigatório';
	return errors;
};

const FormOSMotivoCancelamento = forwardRef(({ id, record, setCarregando, onSuccess }, ref) => {
	const formikRef = React.useRef();
	const { submit } = useCrudSubmit({
		save: OS_MOTIVO_CANCELAMENTO_ENDPOINTS.save,
		update: OS_MOTIVO_CANCELAMENTO_ENDPOINTS.update,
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
			initialValues={{ motivo: record?.motivo ?? '' }}
			enableReinitialize={true}
			validate={validate}
			onSubmit={(values) => submit(values)}
		>
			{({ handleSubmit }) => (
				<form onSubmit={handleSubmit} id="formOSMotivoCancelamento" noValidate>
					<Row>
						<FormField name="motivo" label="Motivo" type="textarea" required autoFocus md={12} />
					</Row>
				</form>
			)}
		</Formik>
	);
});

export default FormOSMotivoCancelamento;
