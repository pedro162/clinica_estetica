import React from 'react';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faCheck, faTrash } from '@fortawesome/free-solid-svg-icons';
import Modal from '../Utils/Modal/index.js';
import Load from '../Utils/Load/index.js';
import useFetch from '../../Hooks/useFetch.js';
import useErrorAlert from '../../Hooks/useErrorAlert.js';
import { UserContex } from '../../Context/UserContex.js';
import { notifySuccess } from '../../functions/notify.js';
import { useRecord } from './hooks.js';

/**
 * Modal de cadastro/edição.
 *
 * O formulário (`form`) deve ser um forwardRef que expõe `submitForm()` e recebe:
 *   id, record, setCarregando, onSuccess
 *
 * Com `id` > 0 o registro é carregado com `fetchOne` antes de exibir o form.
 */
export const CrudFormModal = ({
    title,
    id,
    fetchOne,
    form: Form,
    formProps = {},
    onClose,
    onSaved,
    size = 'lg',
    submitLabel = 'Salvar',
}) => {
    const formRef = React.useRef();
    const [saving, setSaving] = React.useState(false);
    const isEdit = Number(id) > 0;
    const { record, loading, error } = useRecord(isEdit ? fetchOne : null, id);

    useErrorAlert(error);

    React.useEffect(() => {
        // Falha ao carregar o registro: não há o que editar
        if (error && isEdit) onClose && onClose();
        // eslint-disable-next-line react-hooks/exhaustive-deps
    }, [error]);

    const handleSuccess = (json) => {
        onSaved && onSaved(json);
        onClose && onClose();
    };

    const isLoading = isEdit && loading;

    return (
        <Modal
            show={true}
            title={title}
            size={size}
            showHide={() => onClose && onClose()}
            handleConcluir={() => formRef.current && formRef.current.submitForm()}
            labelCanelar="Fechar"
            propsConcluir={{ disabled: saving || isLoading }}
            labelConcluir={<><FontAwesomeIcon icon={faCheck} /> {saving ? 'Salvando...' : submitLabel}</>}
        >
            {isLoading
                ? <Load />
                : (
                    <Form
                        ref={formRef}
                        id={isEdit ? id : null}
                        record={isEdit ? record : null}
                        setCarregando={setSaving}
                        onSuccess={handleSuccess}
                        {...formProps}
                    />
                )}
        </Modal>
    );
};

/**
 * Modal de visualização. `details` recebe { record }.
 */
export const CrudDetailsModal = ({ title, id, fetchOne, details: Details, onClose, size = 'lg' }) => {
    const { record, loading, error } = useRecord(fetchOne, id);

    useErrorAlert(error);

    React.useEffect(() => {
        if (error) onClose && onClose();
        // eslint-disable-next-line react-hooks/exhaustive-deps
    }, [error]);

    return (
        <Modal
            show={true}
            title={title}
            size={size}
            showHide={() => onClose && onClose()}
            noBtnConcluir={true}
            labelCanelar="Fechar"
        >
            {loading || !record ? <Load /> : <Details record={record} />}
        </Modal>
    );
};

/**
 * Modal de exclusão: mostra os detalhes do registro e pede confirmação.
 * Considera sucesso qualquer resposta 2xx (inclusive 204 sem corpo).
 */
export const CrudDeleteModal = ({
    title,
    id,
    fetchOne,
    destroy,
    details: Details,
    onClose,
    onDeleted,
    successMessage = 'Excluído com sucesso',
    size = 'lg',
}) => {
    const { getToken } = React.useContext(UserContex);
    const { record, loading, error } = useRecord(fetchOne, id);
    const deleteRequest = useFetch();

    useErrorAlert(error || deleteRequest.error);

    React.useEffect(() => {
        if (error) onClose && onClose();
        // eslint-disable-next-line react-hooks/exhaustive-deps
    }, [error]);

    const handleDelete = async () => {
        const { url, options } = destroy(id, getToken());
        const { error: deleteError } = await deleteRequest.request(url, options);

        if (deleteError) return;

        notifySuccess(successMessage);
        onDeleted && onDeleted();
        onClose && onClose();
    };

    return (
        <Modal
            show={true}
            title={title}
            size={size}
            showHide={() => onClose && onClose()}
            handleConcluir={handleDelete}
            labelCanelar="Fechar"
            propsConcluir={{ disabled: deleteRequest.loading || loading, variant: 'danger' }}
            classNameConcluir="btn btn-sm"
            labelConcluir={<><FontAwesomeIcon icon={faTrash} /> {deleteRequest.loading ? 'Excluindo...' : 'Confirmar exclusão'}</>}
        >
            {loading || !record
                ? <Load />
                : (
                    <>
                        <div className="alert alert-warning py-2" role="alert">
                            Confira os dados abaixo. Esta ação não poderá ser desfeita.
                        </div>
                        <Details record={record} />
                    </>
                )}
        </Modal>
    );
};
