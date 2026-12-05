import React from 'react';
import { render, screen, fireEvent, waitFor } from '@testing-library/react';
import { Formik } from 'formik';
import FormField from './FormField.js';
import { formatCpfCnpj, formatPhone, formatCep, toMaskNumber } from './masks.js';

describe('formatadores de máscara', () => {
    test('CPF e CNPJ conforme a quantidade de dígitos', () => {
        expect(formatCpfCnpj('12345678901')).toBe('123.456.789-01');
        expect(formatCpfCnpj('1234')).toBe('123.4');
        expect(formatCpfCnpj('12345678000199')).toBe('12.345.678/0001-99');
        expect(formatCpfCnpj('12.345.678/0001-99999')).toBe('12.345.678/0001-99');
    });

    test('telefone fixo e celular', () => {
        expect(formatPhone('1133334444')).toBe('(11) 3333-4444');
        expect(formatPhone('11988887777')).toBe('(11) 98888-7777');
        expect(formatPhone('11')).toBe('(11');
    });

    test('CEP', () => {
        expect(formatCep('01310100')).toBe('01310-100');
        expect(formatCep('abc')).toBe('');
    });

    test('valores da API ou digitados viram número', () => {
        expect(toMaskNumber('1500.000')).toBe(1500);
        expect(toMaskNumber('1.500,25')).toBe(1500.25);
        expect(toMaskNumber(12.5)).toBe(12.5);
        expect(toMaskNumber('')).toBe('');
        expect(toMaskNumber(null)).toBe('');
    });
});

const renderField = (props, initialValue) => {
    const onSubmit = jest.fn();
    render(
        <Formik initialValues={{ campo: initialValue }} onSubmit={onSubmit}>
            {({ handleSubmit }) => (
                <form onSubmit={handleSubmit}>
                    <FormField name="campo" label="Campo" {...props} />
                    <button type="submit">Enviar</button>
                </form>
            )}
        </Formik>
    );
    return onSubmit;
};

test('campo monetário exibe R$ formatado e guarda o número no formulário', async () => {
    const onSubmit = renderField({ type: 'money' }, '1500.000');
    const input = screen.getByLabelText('Campo');

    expect(input.value).toBe('R$ 1.500,00');

    fireEvent.change(input, { target: { value: 'R$ 2.345,67' } });
    expect(input.value).toBe('R$ 2.345,67');

    fireEvent.click(screen.getByText('Enviar'));
    await waitFor(() => expect(onSubmit).toHaveBeenCalled());
    expect(onSubmit.mock.calls[0][0]).toEqual({ campo: 2345.67 });
});

test('campo monetário vazio fica vazio no formulário (para a validação de obrigatório)', async () => {
    const onSubmit = renderField({ type: 'money' }, 10);
    fireEvent.change(screen.getByLabelText('Campo'), { target: { value: '' } });

    fireEvent.click(screen.getByText('Enviar'));
    await waitFor(() => expect(onSubmit).toHaveBeenCalled());
    expect(onSubmit.mock.calls[0][0]).toEqual({ campo: '' });
});

test('percentual respeita o máximo', () => {
    renderField({ type: 'percent', max: 100 }, 10);
    const input = screen.getByLabelText('Campo');

    expect(input.value).toBe('10 %');
    fireEvent.change(input, { target: { value: '150' } });
    expect(input.value).toBe('10 %');
});

test('CPF/CNPJ aplica a máscara enquanto digita', async () => {
    const onSubmit = renderField({ type: 'cpfcnpj' }, '');
    fireEvent.change(screen.getByLabelText('Campo'), { target: { value: '12345678901' } });

    expect(screen.getByLabelText('Campo').value).toBe('123.456.789-01');
    fireEvent.click(screen.getByText('Enviar'));
    await waitFor(() => expect(onSubmit.mock.calls[0][0]).toEqual({ campo: '123.456.789-01' }));
});
