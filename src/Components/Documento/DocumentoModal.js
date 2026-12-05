import React from 'react';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faPrint, faFilePdf, faPaperPlane } from '@fortawesome/free-solid-svg-icons';
import Modal from '../Utils/Modal/index.js';
import Load from '../Utils/Load/index.js';
import { printHtml, toFileName } from './printDocument.js';
import EnviarDocumento from './EnviarDocumento.js';

const PDF_HINT_KEY = 'sb_pdf_hint_seen';

/**
 * Ações "Baixar PDF" e "Imprimir" de um documento (HTML de renderDocumentHtml).
 * `getHtml` é chamado só no clique, então o documento é montado sob demanda.
 *
 * O PDF é gerado pelo próprio navegador: a janela de impressão abre com o nome do
 * arquivo sugerido e o usuário escolhe "Salvar como PDF" como destino. Na primeira
 * vez mostramos uma dica (`hint`) explicando isso.
 *
 * Com `share` ({ tipo, referencia, referencia_id, pessoa, titulo, aviso? }) aparece também
 * o botão "Enviar" (WhatsApp, e-mail ou link) — veja EnviarDocumento.
 *
 * Retorna { buttons, hint, modal } — `buttons` no formato de bottomButtons do Modal;
 * `hint` e `modal` devem ser renderizados no corpo.
 */
export const useDocumentoActions = ({ getHtml, fileName, disabled = false, share }) => {
    const [busy, setBusy] = React.useState(false);
    const [showPdfHint, setShowPdfHint] = React.useState(false);
    const [sending, setSending] = React.useState(false);

    const print = async () => {
        if (disabled || busy) return;
        const html = getHtml();
        if (!html) return;
        setBusy(true);
        await printHtml(html, { fileName: toFileName(fileName) });
        setBusy(false);
    };

    const downloadPdf = () => {
        if (disabled) return;
        if (!window.localStorage?.getItem(PDF_HINT_KEY)) {
            setShowPdfHint(true);
            return;
        }
        print();
    };

    const confirmPdfHint = () => {
        window.localStorage?.setItem(PDF_HINT_KEY, '1');
        setShowPdfHint(false);
        print();
    };

    const buttons = [
        share && {
            label: 'Enviar',
            icon: <FontAwesomeIcon icon={faPaperPlane} />,
            acao: () => !disabled && setSending(true),
            propsAcoes: { variant: 'outline-primary', size: 'sm', disabled },
        },
        {
            label: 'Baixar PDF',
            icon: <FontAwesomeIcon icon={faFilePdf} />,
            acao: downloadPdf,
            propsAcoes: { variant: 'outline-secondary', size: 'sm', disabled: disabled || busy },
        },
        {
            label: busy ? 'Abrindo...' : 'Imprimir',
            icon: <FontAwesomeIcon icon={faPrint} />,
            acao: print,
            propsAcoes: { variant: 'primary', size: 'sm', disabled: disabled || busy },
        },
    ].filter(Boolean);

    const modal = share && sending
        ? <EnviarDocumento share={share} getHtml={getHtml} onClose={() => setSending(false)} />
        : null;

    const hint = showPdfHint ? (
        <div className="alert alert-info d-flex flex-wrap align-items-center justify-content-between gap-2 py-2" role="status">
            <span>
                Na janela que vai abrir, escolha <strong>“Salvar como PDF”</strong> em <em>Destino</em> e clique em <strong>Salvar</strong>.
            </span>
            <span className="d-flex gap-2">
                <button type="button" className="btn btn-sm btn-outline-secondary" onClick={() => setShowPdfHint(false)}>Agora não</button>
                <button type="button" className="btn btn-sm btn-primary" onClick={confirmPdfHint}>Entendi, continuar</button>
            </span>
        </div>
    ) : null;

    return { buttons, hint, modal };
};

/**
 * Pré-visualização de um documento com as ações "Enviar" (se houver `share`), "Baixar PDF" e "Imprimir".
 */
const DocumentoModal = ({ title, html, fileName, loading = false, onClose, extraButtons = [], share, children }) => {
    const ready = Boolean(html) && !loading;
    const { buttons, hint, modal } = useDocumentoActions({ getHtml: () => html, fileName: fileName || title, disabled: !ready, share });

    return (
        <Modal show={true} size="xl" title={title} showHide={onClose} noBtnConcluir={true} labelCanelar="Fechar" bottomButtons={[...extraButtons, ...buttons]}>
            {children}
            {hint}
            {modal}
            {ready ? (
                <iframe
                    title={title}
                    srcDoc={html}
                    style={{ width: '100%', height: '70vh', border: '1px solid var(--sb-border)', borderRadius: 8, background: '#F1ECEE' }}
                />
            ) : (loading && <Load />)}
        </Modal>
    );
};

export default DocumentoModal;
