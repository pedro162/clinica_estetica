import React from 'react';
import { Row } from 'react-bootstrap';
import { FormField } from '../Crud/index.js';
import { TIPO_ITEM_OPTIONS } from './constants.js';

/**
 * Campos de um item de ficha. `prefix` permite usar dentro de listas (ex.: "items.0.").
 */
const ItemFields = ({ prefix = '', autoFocus = false }) => (
    <Row>
        <FormField name={`${prefix}label`} label="Pergunta" required autoFocus={autoFocus} maxLength={255} />
        <FormField name={`${prefix}name`} label="Chave" required maxLength={255} md={3} help="Identificador único do campo" />
        <FormField name={`${prefix}type`} label="Tipo" type="select" required options={TIPO_ITEM_OPTIONS} md={3} />
        <FormField name={`${prefix}options`} label="Opções" maxLength={255} help='Para listas: separe por ";" (ex.: Sim;Não)' />
        <FormField name={`${prefix}default_value`} label="Valor padrão" maxLength={255} md={2} />
        <FormField name={`${prefix}nr_linha`} label="Linha" type="number" min={0} md={2} />
        <FormField name={`${prefix}nr_coluna`} label="Coluna" type="number" min={0} md={2} />
    </Row>
);

export default ItemFields;
