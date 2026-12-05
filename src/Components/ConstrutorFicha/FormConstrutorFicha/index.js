import React, { forwardRef, useImperativeHandle } from 'react';
import { Formik, FieldArray } from 'formik';
import { Row, Col, Button } from 'react-bootstrap';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faPlus, faTrash } from '@fortawesome/free-solid-svg-icons';
import { FormField, useCrudSubmit, estilosCrud } from '../../Crud/index.js';
import { CONSTRUTOR_FICHA_ENDPOINTS } from '../Routes/index.js';

const novoGrupo = (ordem) => ({ id: '', name: '', nr_ordem: ordem });

const toInitialValues = (record) => ({
    name: record?.name ?? '',
    grupos: (record?.grupo ?? [])
        .map((grupo) => ({ id: grupo.id, name: grupo.name ?? '', nr_ordem: grupo.nr_ordem ?? '' }))
        .sort((a, b) => Number(a.nr_ordem) - Number(b.nr_ordem)),
});

const isBlank = (value) => String(value ?? '').trim() === '';

/** Regras alinhadas com FormularioController/FormularioHelper da API. */
const validate = (values) => {
    const errors = {};

    if (isBlank(values.name)) errors.name = 'Obrigatório';
    else if (values.name.trim().length < 2) errors.name = 'Informe pelo menos 2 caracteres';

    const grupos = values.grupos.map((grupo) => {
        const grupoErrors = {};
        if (isBlank(grupo.name)) grupoErrors.name = 'Obrigatório';
        if (isBlank(grupo.nr_ordem) || Number(grupo.nr_ordem) < 0) grupoErrors.nr_ordem = 'Informe a ordem';
        return grupoErrors;
    });

    if (grupos.some((grupoErrors) => Object.keys(grupoErrors).length > 0)) errors.grupos = grupos;

    return errors;
};

const toPayload = (values, id) => ({
    id: id || undefined,
    name: values.name,
    grupos: values.grupos.map((grupo) => ({
        id: grupo.id || undefined,
        name: grupo.name,
        nr_ordem: Number(grupo.nr_ordem),
    })),
});

/**
 * Cadastro de ficha com seus grupos (os itens de cada grupo são
 * editados na tela de grupos).
 */
const FormConstrutorFicha = forwardRef(({ id, record, setCarregando, onSuccess }, ref) => {
    const formikRef = React.useRef();
    const { submit } = useCrudSubmit({
        save: CONSTRUTOR_FICHA_ENDPOINTS.save,
        update: CONSTRUTOR_FICHA_ENDPOINTS.update,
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
                <form onSubmit={handleSubmit} id="FormConstrutorFicha" noValidate>
                    <Row>
                        <FormField name="name" label="Nome da ficha" required autoFocus maxLength={255} md={12} />
                    </Row>

                    <div className={estilosCrud.formSection}>Grupos</div>
                    <FieldArray name="grupos">
                        {({ push, remove }) => (
                            <>
                                {values.grupos.length === 0 && (
                                    <p className="text-muted">Nenhum grupo adicionado. Os grupos organizam as perguntas da ficha.</p>
                                )}
                                {values.grupos.map((grupo, index) => (
                                    <Row key={grupo.id || `novo-${index}`} className="align-items-start">
                                        <FormField name={`grupos.${index}.nr_ordem`} label="Ordem" type="number" min={0} required md={2} />
                                        <FormField name={`grupos.${index}.name`} label="Nome do grupo" required maxLength={255} md={8} />
                                        <Col xs={12} md={2} className="mb-3 d-flex align-items-end" style={{ minHeight: '58px' }}>
                                            <Button variant="outline-danger" size="sm" onClick={() => remove(index)} title="Remover grupo">
                                                <FontAwesomeIcon icon={faTrash} /> Remover
                                            </Button>
                                        </Col>
                                    </Row>
                                ))}
                                <Button variant="outline-secondary" size="sm" onClick={() => push(novoGrupo(values.grupos.length + 1))}>
                                    <FontAwesomeIcon icon={faPlus} /> Adicionar grupo
                                </Button>
                            </>
                        )}
                    </FieldArray>
                </form>
            )}
        </Formik>
    );
});

export default FormConstrutorFicha;
