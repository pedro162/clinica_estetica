import React, { forwardRef, useImperativeHandle } from 'react';
import { Formik } from 'formik';
import { Row } from 'react-bootstrap';
import { CrudFormModal, FormField, useCrudSubmit } from '../../Crud/index.js';
import Details from '../Visualizar/details.js';
import { CONSULTA_ENDPOINTS } from '../Routes/index.js';

const FormCancelarConsulta = forwardRef(({ id, record, setCarregando, onSuccess }, ref) => {
    const formikRef = React.useRef();
    const { submit } = useCrudSubmit({
        update: CONSULTA_ENDPOINTS.cancel,
        id,
        setCarregando,
        onSuccess,
        successMessage: 'Atendimento cancelado',
    });

    useImperativeHandle(ref, () => ({
        submitForm: () => formikRef.current && formikRef.current.handleSubmit(),
    }));

    return (
        <>
            <Details record={record} />
            <Formik
                innerRef={formikRef}
                initialValues={{ ds_cancelamento: '' }}
                validate={(values) => (String(values.ds_cancelamento).trim().length < 2 ? { ds_cancelamento: 'Informe o motivo do cancelamento' } : {})}
                onSubmit={(values) => submit(values)}
            >
                {({ handleSubmit }) => (
                    <form onSubmit={handleSubmit} id="FormCancelarConsulta" noValidate>
                        <Row>
                            <FormField name="ds_cancelamento" label="Motivo do cancelamento" type="textarea" required autoFocus md={12} />
                        </Row>
                    </form>
                )}
            </Formik>
        </>
    );
});

const Cancelar = ({ id, onClose, onSaved }) => (
    <CrudFormModal
        title="Cancelar atendimento"
        id={id}
        fetchOne={CONSULTA_ENDPOINTS.one}
        form={FormCancelarConsulta}
        onClose={onClose}
        onSaved={onSaved}
    />
);

export default Cancelar;
