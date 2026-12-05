import React, { forwardRef, useImperativeHandle } from 'react';
import { Formik } from 'formik';
import { Row } from 'react-bootstrap';
import { CrudFormModal, useCrudSubmit } from '../../Crud/index.js';
import CaixaSelectField from '../../Caixa/CaixaSelectField.js';
import Details from '../Visualizar/details.js';
import { CONTAS_RECEBER_ITEM_ENDPOINTS } from '../Routes/index.js';

/** Baixa integral da parcela no caixa escolhido (API: ContaReceberItemHelper::baixar). */
const FormBaixarItem = forwardRef(({ id, record, setCarregando, onSuccess }, ref) => {
    const formikRef = React.useRef();
    const { submit } = useCrudSubmit({
        update: CONTAS_RECEBER_ITEM_ENDPOINTS.baixar,
        id,
        setCarregando,
        onSuccess,
        successMessage: 'Parcela baixada com sucesso',
    });

    useImperativeHandle(ref, () => ({
        submitForm: () => formikRef.current && formikRef.current.handleSubmit(),
    }));

    return (
        <>
            <Details record={record} compact />
            <Formik
                innerRef={formikRef}
                initialValues={{ caixa_id: '' }}
                validate={(values) => (values.caixa_id ? {} : { caixa_id: 'Escolha o caixa que recebe o valor' })}
                onSubmit={(values) => submit({ caixa_id: values.caixa_id })}
            >
                {({ handleSubmit }) => (
                    <form onSubmit={handleSubmit} id="FormBaixarItem" noValidate>
                        <Row>
                            <CaixaSelectField required md={12} />
                        </Row>
                    </form>
                )}
            </Formik>
        </>
    );
});

const Baixar = ({ id, onClose, onSaved }) => (
    <CrudFormModal
        title={`Baixar parcela nº ${id}`}
        id={id}
        fetchOne={CONTAS_RECEBER_ITEM_ENDPOINTS.one}
        form={FormBaixarItem}
        onClose={onClose}
        onSaved={onSaved}
    />
);

export default Baixar;
