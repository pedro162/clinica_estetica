import React from 'react';
import { getRecord } from '../../functions/apiData.js';
import Cadastrar from './Cadastrar/index.js';
import Imprimir from './Imprimir/index.js';
import { atestadoDoAtendimento } from './constants.js';

/**
 * Emite um atestado (comparecimento por padrão) já preenchido com os dados do
 * atendimento e, em seguida, abre o documento para imprimir/enviar.
 */
const EmitirDoAtendimento = ({ atendimento, onClose }) => {
    const [emitidoId, setEmitidoId] = React.useState(null);
    const savedRef = React.useRef(false);
    const { initialValues, displayValues } = atestadoDoAtendimento(atendimento);

    if (emitidoId) return <Imprimir id={emitidoId} onClose={onClose} />;

    return (
        <Cadastrar
            initialValues={initialValues}
            displayValues={displayValues}
            onSaved={(json) => {
                const id = getRecord(json)?.id;
                if (id) {
                    savedRef.current = true;
                    setEmitidoId(id);
                }
            }}
            onClose={() => {
                if (!savedRef.current && onClose) onClose();
            }}
        />
    );
};

export default EmitirDoAtendimento;
