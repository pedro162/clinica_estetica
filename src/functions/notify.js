import Swal from 'sweetalert2'

export const COLOR_SUCCESS = '#8C4B6E';
export const COLOR_DANGER = '#C2445A';

export const notifySuccess = (text = 'Registrado com sucesso', title = '') => Swal.fire({
    icon: 'success',
    title,
    text,
    confirmButtonColor: COLOR_SUCCESS,
});

const escapeHtml = (value) => String(value)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;');

/** Exibe o erro; mensagens com várias linhas (ex.: validação 422) aparecem uma por linha. */
export const notifyError = (text = 'Ocorreu um erro inesperado.', title = 'Oops...') => Swal.fire({
    icon: 'error',
    title,
    html: escapeHtml(text).split('\n').join('<br/>'),
    confirmButtonColor: COLOR_SUCCESS,
});

export const notifyWarning = (text, title = 'Atenção') => Swal.fire({
    icon: 'warning',
    title,
    text,
    confirmButtonColor: COLOR_SUCCESS,
});

/**
 * Pede confirmação ao usuário. Resolve para true/false.
 */
export const confirmAction = async ({
    title = 'Tem certeza?',
    text = '',
    confirmButtonText = 'Sim, confirmar',
    cancelButtonText = 'Cancelar',
    icon = 'warning',
} = {}) => {
    const result = await Swal.fire({
        icon,
        title,
        text,
        showCancelButton: true,
        confirmButtonText,
        cancelButtonText,
        confirmButtonColor: COLOR_DANGER,
        reverseButtons: true,
        focusCancel: true,
    });

    return Boolean(result.isConfirmed);
};
