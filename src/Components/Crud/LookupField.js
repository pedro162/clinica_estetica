import React from 'react';
import { useField, useFormikContext } from 'formik';
import { Col } from 'react-bootstrap';
import Required from '../FormControl/Required.js';

/**
 * Campo de busca (código + descrição + botão de pesquisa em modal),
 * integrado ao Formik. Encapsula o componente FormControl/Required.
 *
 * <LookupField
 *     name="pessoa_id"
 *     label="Pessoa"
 *     required
 *     displayValue={record?.pessoa?.name}     // nome exibido ao editar
 *     fetchOptions={CLIENTES_ALL_POST}        // endpoint de autocomplete (to_require)
 *     searchComponent={Clientes}              // listagem aberta no botão de busca
 *     modalTitle="Escolha uma pessoa"
 * />
 */
const LookupField = ({
    name,
    label,
    required = false,
    displayValue = '',
    fetchOptions,
    searchComponent,
    modalTitle,
    placeholder = 'Digite para pesquisar...',
    xs = 12,
    md = 6,
    className = 'mb-3',
    onSelect,
}) => {
    const [field, meta] = useField(name);
    const { setFieldValue, setFieldTouched } = useFormikContext();
    const invalid = Boolean(meta.touched && meta.error);

    return (
        <Col xs={xs} md={md} className={className}>
            <Required
                data={{
                    hasLabel: true,
                    contentLabel: <>{label}{required && <span className="text-danger"> *</span>}</>,
                    atributsFormLabel: { className: 'mb-1' },
                    atributsFormControl: {
                        name,
                        id: name,
                        value: field.value,
                        name_servico: displayValue,
                        placeholder,
                        onChange: () => null,
                        onBlur: () => setFieldTouched(name, true, false),
                    },
                    atributsContainer: {},
                    hookToLoadFromDescription: fetchOptions,
                    callbackDataItemChoice: (item) => {
                        const value = item && !Array.isArray(item) ? (item.value ?? '') : '';
                        setFieldValue(name, value);
                        onSelect && onSelect(item);
                    },
                }}
                ComponentFilter={searchComponent}
                componentTitle={modalTitle}
            />
            {invalid && <div className="invalid-feedback d-block">{meta.error}</div>}
        </Col>
    );
};

export default LookupField;
