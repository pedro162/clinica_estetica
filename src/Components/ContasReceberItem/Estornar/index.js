import React, { forwardRef, useImperativeHandle } from 'react';
import { Formik } from 'formik';
import { Row } from 'react-bootstrap';
import { CrudFormModal, FormField, useCrudSubmit } from '../../Crud/index.js';
import CaixaSelectField from '../../Caixa/CaixaSelectField.js';
import Details from '../Visualizar/details.js';
import { CONTAS_RECEBER_ITEM_ENDPOINTS } from '../Routes/index.js';

/** Regras alinhadas com ReverseAccountReceivableItemRequest (caixa_id e descricao obrigatórios). */
const validate = (values) => {
    const errors = {};
    if (!values.caixa_id) errors.caixa_id = 'Escolha o caixa de onde o valor sai';
    if (String(values.descricao ?? '').trim().length < 2) errors.descricao = 'Informe o motivo do estorno';
    return errors;
};

const FormEstornarItem = forwardRef(({ id, record, setCarregando, onSuccess }, ref) => {
    const formikRef = React.useRef();
    const { submit } = useCrudSubmit({
        update: CONTAS_RECEBER_ITEM_ENDPOINTS.estornar,
        id,
        setCarregando,
        onSuccess,
        successMessage: 'Estorno realizado com sucesso',
    });

    useImperativeHandle(ref, () => ({
        submitForm: () => formikRef.current && formikRef.current.handleSubmit(),
    }));

    return (
        <>
            <div className="alert alert-warning py-2" role="alert">
                O valor desta baixa será retirado do caixa escolhido e a parcela voltará a ficar em aberto.
            </div>
            <Details record={record} compact />
            <Formik
                innerRef={formikRef}
                initialValues={{ caixa_id: record?.caixa_id ?? '', descricao: '' }}
                enableReinitialize={true}
                validate={validate}
                onSubmit={(values) => submit({ caixa_id: values.caixa_id, descricao: String(values.descricao).trim() })}
            >
                {({ handleSubmit }) => (
                    <form onSubmit={handleSubmit} id="FormEstornarItem" noValidate>
                        <Row>
                            <CaixaSelectField required md={12} />
                            <FormField name="descricao" label="Motivo do estorno" type="textarea" required maxLength={255} md={12} />
                        </Row>
                    </form>
                )}
            </Formik>
        </>
    );
});

const Estornar = ({ id, onClose, onSaved }) => (
    <CrudFormModal
        title={`Estornar baixa nº ${id}`}
        id={id}
        fetchOne={CONTAS_RECEBER_ITEM_ENDPOINTS.one}
        form={FormEstornarItem}
        onClose={onClose}
        onSaved={onSaved}
    />
);

export default Estornar;
