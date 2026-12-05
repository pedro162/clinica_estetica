import React from 'react';
import useErrorAlert from '../../../Hooks/useErrorAlert.js';
import { useRecord } from '../../Crud/index.js';
import { DocumentoModal, renderDocumentHtml } from '../../Documento/index.js';
import { ATESTADOS_ENDPOINTS } from '../Routes/index.js';
import AtestadoDocumento from '../Documento/AtestadoDocumento.js';
import { atestadoFileName, atestadoShare, tituloAtestado } from '../constants.js';

/** Visualizar, imprimir, baixar PDF e enviar (WhatsApp / e-mail / link) um atestado. */
const Imprimir = ({ id, onClose, onEdit }) => {
    const { record, loading, error } = useRecord(ATESTADOS_ENDPOINTS.one, id);
    const fileName = atestadoFileName(record);

    useErrorAlert(error);

    React.useEffect(() => {
        if (error) onClose && onClose();
        // eslint-disable-next-line react-hooks/exhaustive-deps
    }, [error]);

    const html = React.useMemo(
        () => (record ? renderDocumentHtml(<AtestadoDocumento record={record} />, { title: fileName }) : ''),
        // eslint-disable-next-line react-hooks/exhaustive-deps
        [record]
    );

    const editButton = onEdit && record?.status === 'emitido'
        ? [{ label: 'Editar', acao: () => onEdit(id), propsAcoes: { variant: 'outline-secondary', size: 'sm' } }]
        : [];

    return (
        <DocumentoModal
            title={`${tituloAtestado(record?.tipo) || 'Atestado'} nº A${id}${record?.pessoa?.name ? ` · ${record.pessoa.name}` : ''}`}
            html={html}
            fileName={fileName}
            loading={loading}
            onClose={onClose}
            share={atestadoShare(record)}
            extraButtons={editButton}
        />
    );
};

export default Imprimir;
