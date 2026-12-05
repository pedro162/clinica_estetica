import React from 'react';
import { useField } from 'formik';
import { Col, Form } from 'react-bootstrap';

/**
 * Campo de formulário integrado ao Formik.
 *
 * <FormField name="name" label="Nome" required />
 * <FormField name="tipo" label="Tipo" type="select" options={[{label, value}]} />
 * <FormField name="ids" label="Planos" type="select" multiple options={...} />
 * <FormField name="obs" label="Observação" type="textarea" md={12} />
 *
 * Exibe a mensagem de erro de validação somente após o campo ser tocado
 * (ou após a tentativa de envio).
 */
const FormField = ({
    name,
    label,
    type = 'text',
    options = [],
    required = false,
    help,
    xs = 12,
    md = 6,
    className = 'mb-3',
    ...inputProps
}) => {
    const [field, meta] = useField({ name, multiple: inputProps.multiple });
    const invalid = Boolean(meta.touched && meta.error);
    const controlId = inputProps.id || `field-${name}`;

    let control;

    if (type === 'select') {
        const value = inputProps.multiple
            ? (Array.isArray(field.value) ? field.value.map(String) : [])
            : (field.value ?? '');

        control = (
            <Form.Select
                size="sm"
                {...field}
                value={value}
                isInvalid={invalid}
                {...inputProps}
            >
                {options.map((option, index) => (
                    <option key={index} value={option.value ?? option.valor ?? ''} {...(option.props || {})}>
                        {option.label}
                    </option>
                ))}
            </Form.Select>
        );
    } else if (type === 'textarea') {
        control = (
            <Form.Control
                as="textarea"
                rows={3}
                size="sm"
                {...field}
                value={field.value ?? ''}
                isInvalid={invalid}
                {...inputProps}
            />
        );
    } else {
        control = (
            <Form.Control
                type={type}
                size="sm"
                {...field}
                value={field.value ?? ''}
                isInvalid={invalid}
                {...inputProps}
            />
        );
    }

    return (
        <Col xs={xs} md={md} className={className}>
            <Form.Group controlId={controlId}>
                {label && (
                    <Form.Label className="mb-1">
                        {label}{required && <span className="text-danger"> *</span>}
                    </Form.Label>
                )}
                {control}
                {help && !invalid && <Form.Text muted>{help}</Form.Text>}
                <Form.Control.Feedback type="invalid">{meta.error}</Form.Control.Feedback>
            </Form.Group>
        </Col>
    );
};

export default FormField;
