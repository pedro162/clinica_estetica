import React, { forwardRef, useImperativeHandle } from 'react';
import { Formik, FieldArray } from 'formik';
import { Row, Button, Card } from 'react-bootstrap';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faPlus, faTrash } from '@fortawesome/free-solid-svg-icons';
import { FormField, useCrudSubmit, estilosCrud } from '../../Crud/index.js';
import ItemFields from '../../ConstrutorFichaItem/ItemFields.js';
import { validateItem, itemToForm, itemToPayload } from '../../ConstrutorFichaItem/constants.js';
import { CONSTRUTOR_FICHA_GRUPO_ENDPOINTS } from '../Routes/index.js';

const toInitialValues = (record) => ({
    name: record?.name ?? '',
    items: (record?.item ?? []).map(itemToForm),
});

/** Regras alinhadas com FormularioGrupoController da API. */
const validate = (values) => {
    const errors = {};

    if (String(values.name ?? '').trim().length < 2) errors.name = 'Informe pelo menos 2 caracteres';

    const items = values.items.map(validateItem);
    if (items.some((itemErrors) => Object.keys(itemErrors).length > 0)) errors.items = items;

    return errors;
};

const toPayload = (values, id) => ({
    id,
    name: values.name,
    items: values.items.map(itemToPayload),
});

/** Edição do grupo e de suas perguntas (itens). */
const FormGrupo = forwardRef(({ id, record, setCarregando, onSuccess }, ref) => {
    const formikRef = React.useRef();
    const { submit } = useCrudSubmit({
        save: CONSTRUTOR_FICHA_GRUPO_ENDPOINTS.save,
        update: CONSTRUTOR_FICHA_GRUPO_ENDPOINTS.update,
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
            onSubmit={(values) => submit(toPayload(values, id))}
        >
            {({ handleSubmit, values }) => (
                <form onSubmit={handleSubmit} id="FormGrupo" noValidate>
                    <Row>
                        <FormField name="name" label="Nome do grupo" required autoFocus maxLength={255} md={12} />
                    </Row>

                    <div className={estilosCrud.formSection}>Perguntas</div>
                    <FieldArray name="items">
                        {({ push, remove }) => (
                            <>
                                {values.items.length === 0 && <p className="text-muted">Nenhuma pergunta adicionada.</p>}
                                {values.items.map((item, index) => (
                                    <Card key={item.id || `novo-${index}`} className="mb-3">
                                        <Card.Header className="d-flex justify-content-between align-items-center py-1">
                                            <span>Pergunta {index + 1}</span>
                                            <Button variant="outline-danger" size="sm" onClick={() => remove(index)}>
                                                <FontAwesomeIcon icon={faTrash} /> Remover
                                            </Button>
                                        </Card.Header>
                                        <Card.Body className="pb-0">
                                            <ItemFields prefix={`items.${index}.`} />
                                        </Card.Body>
                                    </Card>
                                ))}
                                <Button variant="outline-secondary" size="sm" onClick={() => push(itemToForm({ nr_linha: values.items.length + 1, nr_coluna: 1 }))}>
                                    <FontAwesomeIcon icon={faPlus} /> Adicionar pergunta
                                </Button>
                            </>
                        )}
                    </FieldArray>
                </form>
            )}
        </Formik>
    );
});

export default FormGrupo;
