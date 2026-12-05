import React, { forwardRef, useImperativeHandle } from 'react';
import { Formik } from 'formik';
import { Row } from 'react-bootstrap';
import { CrudFormModal, DetailsList, FormField, useCrudSubmit } from '../../Crud/index.js';
import { FORMAT_DATA_PT_BR } from '../../../functions/index.js';
import { ATESTADOS_ENDPOINTS } from '../Routes/index.js';
import { tipoAtestadoLabel } from '../constants.js';

const FormCancelarAtestado = forwardRef(({ id, record, setCarregando, onSuccess }, ref) => {
    const formikRef = React.useRef();
    const { submit } = useCrudSubmit({
        update: ATESTADOS_ENDPOINTS.cancelar,
        id,
        setCarregando,
        onSuccess,
        successMessage: 'Atestado cancelado',
    });

    useImperativeHandle(ref, () => ({
        submitForm: () => formikRef.current && formikRef.current.handleSubmit(),
    }));

    return (
        <>
            <div className="alert alert-warning py-2">
                O atestado continua no histórico, marcado como cancelado; reimpressões sairão com a indicação “sem validade”.
            </div>
            <DetailsList
                title={record?.pessoa?.name}
                items={[
                    { label: 'Tipo', value: tipoAtestadoLabel(record?.tipo) },
                    { label: 'Data do atendimento', value: FORMAT_DATA_PT_BR(record?.dt_atendimento) },
                    { label: 'Texto', value: record?.texto, full: true },
                ]}
            />
            <Formik
                innerRef={formikRef}
                initialValues={{ ds_cancelamento: '' }}
                validate={(values) => (String(values.ds_cancelamento).trim().length < 2 ? { ds_cancelamento: 'Informe o motivo do cancelamento' } : {})}
                onSubmit={(values) => submit({ ds_cancelamento: String(values.ds_cancelamento).trim() })}
            >
                {({ handleSubmit }) => (
                    <form onSubmit={handleSubmit} id="FormCancelarAtestado" noValidate>
                        <Row>
                            <FormField name="ds_cancelamento" label="Motivo do cancelamento" type="textarea" required maxLength={500} md={12} />
                        </Row>
                    </form>
                )}
            </Formik>
        </>
    );
});

const Cancelar = ({ id, onClose, onSaved }) => (
    <CrudFormModal
        title={`Cancelar atestado nº A${id}`}
        id={id}
        fetchOne={ATESTADOS_ENDPOINTS.one}
        form={FormCancelarAtestado}
        submitLabel="Cancelar atestado"
        onClose={onClose}
        onSaved={onSaved}
    />
);

export default Cancelar;
