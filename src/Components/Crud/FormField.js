import React from 'react';
import { useField } from 'formik';
import { Col, Form } from 'react-bootstrap';
import { NumericFormat } from 'react-number-format';
import { TEXT_MASKS, toMaskNumber } from './masks.js';

/** Máscaras numéricas: o Formik guarda o número (ou '' quando vazio), a tela mostra o valor formatado. */
const NUMBER_MASKS = {
    money: { prefix: 'R$ ', decimalScale: 2, fixedDecimalScale: true, placeholder: 'R$ 0,00' },
    percent: { suffix: ' %', decimalScale: 2, fixedDecimalScale: false, placeholder: '0 %' },
};

/**
 * Campo de formulário integrado ao Formik.
 *
 * <FormField name="name" label="Nome" required />
 * <FormField name="tipo" label="Tipo" type="select" options={[{label, value}]} />
 * <FormField name="ids" label="Planos" type="select" multiple options={...} />
 * <FormField name="obs" label="Observação" type="textarea" md={12} />
 * <FormField name="vrLiquido" label="Valor" type="money" />          // R$ 1.234,56 -> 1234.56
 * <FormField name="taxa" label="Taxa" type="percent" max={100} />    // 12,5 % -> 12.5
 * <FormField name="documento" label="CPF / CNPJ" type="cpfcnpj" />  // também: phone, cep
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
    const [field, meta, helpers] = useField({ name, multiple: inputProps.multiple });
    const invalid = Boolean(meta.touched && meta.error);
    const controlId = inputProps.id || `field-${name}`;

    let control;

    if (NUMBER_MASKS[type]) {
        const { min, max, step, ...rest } = inputProps;
        const minimum = min === undefined ? 0 : Number(min);
        const maximum = max === undefined ? undefined : Number(max);

        control = (
            <NumericFormat
                customInput={Form.Control}
                size="sm"
                inputMode="decimal"
                thousandSeparator="."
                decimalSeparator=","
                allowNegative={minimum < 0}
                isAllowed={({ floatValue }) => floatValue === undefined || maximum === undefined || floatValue <= maximum}
                {...NUMBER_MASKS[type]}
                name={field.name}
                value={toMaskNumber(field.value)}
                valueIsNumericString={false}
                onValueChange={({ floatValue }, { source }) => {
                    if (source === 'prop') return;
                    helpers.setValue(floatValue === undefined ? '' : floatValue);
                }}
                onBlur={field.onBlur}
                isInvalid={invalid}
                {...rest}
            />
        );
    } else if (TEXT_MASKS[type]) {
        const mask = TEXT_MASKS[type];

        control = (
            <Form.Control
                type="text"
                size="sm"
                inputMode={mask.inputMode}
                placeholder={mask.placeholder}
                maxLength={mask.maxLength}
                {...field}
                value={mask.format(field.value)}
                onChange={(ev) => helpers.setValue(mask.format(ev.target.value))}
                isInvalid={invalid}
                {...inputProps}
            />
        );
    } else if (type === 'select') {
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
