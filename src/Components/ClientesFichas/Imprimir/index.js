import React from 'react';
import useErrorAlert from '../../../Hooks/useErrorAlert.js';
import { useRecord } from '../../Crud/index.js';
import { DocumentoModal, renderDocumentHtml } from '../../Documento/index.js';
import { CLIENTES_FICHAS_ENDPOINTS } from '../Routes/index.js';
import FichaDocumento from '../Documento/FichaDocumento.js';
import { fichaFileName, fichaShare } from '../fichaUtils.js';

/** Pré-visualização da ficha no formato de impressão, com "Baixar PDF" e "Imprimir". */
const Imprimir = ({ id, onClose }) => {
    const { record, loading, error } = useRecord(CLIENTES_FICHAS_ENDPOINTS.one, id);
    const fileName = fichaFileName(record);

    useErrorAlert(error);

    React.useEffect(() => {
        if (error) onClose && onClose();
        // eslint-disable-next-line react-hooks/exhaustive-deps
    }, [error]);

    const html = React.useMemo(
        () => (record ? renderDocumentHtml(<FichaDocumento record={record} />, { title: fileName }) : ''),
        // eslint-disable-next-line react-hooks/exhaustive-deps
        [record]
    );

    return <DocumentoModal title={`Ficha nº ${id}`} html={html} fileName={fileName} loading={loading} onClose={onClose} share={fichaShare(record)} />;
};

export default Imprimir;
