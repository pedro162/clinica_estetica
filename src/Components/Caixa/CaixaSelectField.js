import React from 'react';
import { FormField, useOptionsList } from '../Crud/index.js';
import { toOptions } from '../../functions/apiData.js';
import { CAIXA_ENDPOINTS } from './Routes/index.js';

/**
 * Select de caixa para formulários Formik (baixas, estornos...).
 * Lista apenas caixas liberados.
 */
const CaixaSelectField = ({ name = 'caixa_id', label = 'Caixa', ...props }) => {
    const { list, loading } = useOptionsList(CAIXA_ENDPOINTS.all);
    const liberados = list.filter((caixa) => caixa?.status_bloqueio !== 'bloqueado');

    return (
        <FormField
            name={name}
            label={label}
            type="select"
            options={toOptions(liberados)}
            disabled={loading}
            {...props}
        />
    );
};

export default CaixaSelectField;
