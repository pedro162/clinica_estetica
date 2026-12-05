import React, { forwardRef, useImperativeHandle } from 'react';
import { Formik } from 'formik';
import { useCrudSubmit } from '../../Crud/index.js';
import ItemFields from '../ItemFields.js';
import { validateItem, itemToForm, itemToPayload } from '../constants.js';
import { CONSTRUTOR_FICHA_ITEM_ENDPOINTS } from '../Routes/index.js';

/** Edição de uma pergunta (item) da ficha. */
const FormItem = forwardRef(({ id, record, setCarregando, onSuccess }, ref) => {
    const formikRef = React.useRef();
    const { submit } = useCrudSubmit({
        save: CONSTRUTOR_FICHA_ITEM_ENDPOINTS.save,
        update: CONSTRUTOR_FICHA_ITEM_ENDPOINTS.update,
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
            initialValues={itemToForm(record)}
            enableReinitialize={true}
            validate={validateItem}
            onSubmit={(values) => submit(itemToPayload(values))}
        >
            {({ handleSubmit }) => (
                <form onSubmit={handleSubmit} id="FormItem" noValidate>
                    <ItemFields autoFocus />
                </form>
            )}
        </Formik>
    );
});

export default FormItem;
