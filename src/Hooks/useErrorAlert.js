import React from 'react';
import { notifyError } from '../functions/notify.js';

/**
 * Exibe um alerta de erro uma única vez sempre que `error` mudar.
 * Substitui o padrão `if (error) { Swal.fire(...) }` dentro do render,
 * que disparava o alerta a cada re-renderização.
 */
const useErrorAlert = (error) => {
    React.useEffect(() => {
        if (error) {
            notifyError(error);
        }
    }, [error]);
};

export default useErrorAlert;
