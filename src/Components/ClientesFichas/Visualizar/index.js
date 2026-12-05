import React from 'react';
import Modal from '../../Utils/Modal/index.js';
import Load from '../../Utils/Load/index.js';
import useErrorAlert from '../../../Hooks/useErrorAlert.js';
import { useRecord } from '../../Crud/index.js';
import { useDocumentoActions, renderDocumentHtml } from '../../Documento/index.js';
import { CLIENTES_FICHAS_ENDPOINTS } from '../Routes/index.js';
import FichaDocumento from '../Documento/FichaDocumento.js';
import { fichaFileName, fichaShare } from '../fichaUtils.js';
import Details from './details.js';

/**
 * Visualização da ficha do cliente, com "Baixar PDF" e "Imprimir".
 * `onEdit` (opcional) exibe o botão "Editar".
 */
const Visualizar = ({ id, onClose, onEdit }) => {
    const { record, loading, error } = useRecord(CLIENTES_FICHAS_ENDPOINTS.one, id);
    const ready = !loading && Boolean(record);

    useErrorAlert(error);

    React.useEffect(() => {
        if (error) onClose && onClose();
        // eslint-disable-next-line react-hooks/exhaustive-deps
    }, [error]);

    const { buttons, hint, modal } = useDocumentoActions({
        getHtml: () => renderDocumentHtml(<FichaDocumento record={record} />, { title: fichaFileName(record) }),
        fileName: fichaFileName(record),
        disabled: !ready,
        share: fichaShare(record),
    });

    const editButton = onEdit ? [{ label: 'Editar', acao: () => onEdit(id), propsAcoes: { variant: 'outline-primary', size: 'sm' } }] : [];

    return (
        <Modal
            show={true}
            size="xl"
            title={record?.pessoa?.name ? `Ficha nº ${id} · ${record.pessoa.name}` : `Ficha nº ${id}`}
            showHide={() => onClose && onClose()}
            noBtnConcluir={true}
            labelCanelar="Fechar"
            bottomButtons={[...editButton, ...buttons]}
        >
            {hint}
            {modal}
            {ready ? <Details record={record} /> : <Load />}
        </Modal>
    );
};

export default Visualizar;
