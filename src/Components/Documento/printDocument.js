import ReactDOMServer from 'react-dom/server';

/**
 * Estilos dos documentos impressos (ficha, recibo...). Ficam embutidos no HTML
 * gerado, pois a impressão acontece num iframe isolado do restante da aplicação.
 */
export const DOCUMENT_CSS = `
    @page { size: A4; margin: 14mm 12mm; }
    * { box-sizing: border-box; }
    html, body { margin: 0; padding: 0; background: #fff; }
    body {
        font-family: 'Helvetica Neue', Arial, sans-serif;
        font-size: 11.5px;
        line-height: 1.45;
        color: #2A2130;
        -webkit-print-color-adjust: exact;
        print-color-adjust: exact;
    }
    .doc { max-width: 186mm; margin: 0 auto; padding: 8px 4px; }
    .doc-header {
        display: flex; justify-content: space-between; align-items: flex-start; gap: 16px;
        padding-bottom: 10px; margin-bottom: 14px; border-bottom: 2px solid #8C4B6E;
    }
    .doc-brand { display: flex; align-items: center; gap: 10px; }
    .doc-logo {
        width: 40px; height: 40px; border-radius: 10px; background: #8C4B6E; color: #fff;
        display: flex; align-items: center; justify-content: center; font-weight: 700; font-size: 15px;
    }
    .doc-brand-name { font-size: 16px; font-weight: 700; color: #5F2F4A; }
    .doc-brand-tagline { font-size: 10.5px; color: #7B7180; }
    .doc-company { text-align: right; font-size: 10.5px; color: #3D3441; }
    .doc-company strong { display: block; font-size: 11.5px; color: #2A2130; }
    .doc-title-row { display: flex; justify-content: space-between; align-items: baseline; gap: 12px; margin-bottom: 12px; }
    .doc-title { margin: 0; font-size: 17px; font-weight: 700; letter-spacing: .2px; text-transform: uppercase; color: #2A2130; }
    .doc-number { font-size: 11px; color: #7B7180; white-space: nowrap; }
    .doc-badge {
        display: inline-block; padding: 1px 8px; border-radius: 10px; font-size: 10px; font-weight: 600;
        background: #F4E8EE; color: #5F2F4A; margin-left: 6px; text-transform: uppercase;
    }
    .doc-section { margin: 14px 0 6px; page-break-inside: avoid; break-inside: avoid; }
    .doc-section-title {
        font-size: 11px; font-weight: 700; text-transform: uppercase; letter-spacing: .5px; color: #5F2F4A;
        padding: 4px 8px; background: #FAF4F7; border-left: 3px solid #8C4B6E; margin-bottom: 8px;
    }
    .doc-grid { display: grid; grid-template-columns: repeat(3, 1fr); gap: 6px 14px; }
    .doc-grid.cols-2 { grid-template-columns: repeat(2, 1fr); }
    .doc-field { min-width: 0; }
    .doc-field.full { grid-column: 1 / -1; }
    .doc-label { font-size: 9.5px; text-transform: uppercase; letter-spacing: .3px; color: #7B7180; }
    .doc-value {
        min-height: 16px; padding-bottom: 2px; border-bottom: 1px dotted #CFC4CA;
        white-space: pre-wrap; word-break: break-word;
    }
    .doc-value.empty { color: #B3A9AF; }
    .doc-text { margin: 8px 0; font-size: 12.5px; line-height: 1.7; text-align: justify; }
    .doc-amount {
        display: inline-block; padding: 6px 14px; border: 2px solid #8C4B6E; border-radius: 6px;
        font-size: 16px; font-weight: 700; color: #5F2F4A;
    }
    .doc-table { width: 100%; border-collapse: collapse; margin-top: 4px; }
    .doc-table th, .doc-table td { padding: 5px 6px; border-bottom: 1px solid #EBE3E7; text-align: left; }
    .doc-table th { font-size: 9.5px; text-transform: uppercase; color: #7B7180; background: #FCFAF9; }
    .doc-table td.num, .doc-table th.num { text-align: right; white-space: nowrap; }
    .doc-table tfoot td { font-weight: 700; border-top: 2px solid #EBE3E7; border-bottom: 0; }
    .doc-alert { padding: 6px 10px; border-radius: 4px; background: #FFF4E5; color: #7A4B00; font-size: 10.5px; margin-bottom: 10px; }
    .doc-signatures { display: flex; justify-content: space-around; gap: 30px; margin-top: 46px; page-break-inside: avoid; break-inside: avoid; }
    .doc-signature { flex: 1; max-width: 260px; text-align: center; font-size: 10.5px; }
    .doc-signature-line { border-top: 1px solid #2A2130; margin-bottom: 3px; }
    .doc-place-date { margin-top: 26px; text-align: right; font-size: 11.5px; }
    .doc-footer {
        margin-top: 22px; padding-top: 6px; border-top: 1px solid #EBE3E7;
        display: flex; justify-content: space-between; font-size: 9.5px; color: #7B7180;
    }
    .doc-confidential { color: #C2445A; font-weight: 700; }
    .doc-body-text { margin: 26px 0 10px; font-size: 13.5px; line-height: 1.9; text-align: justify; text-indent: 2.5em; }
    .doc-cid { margin: 8px 0; font-size: 12px; }
    .doc-cid small { color: #7B7180; }
    .doc-stamp-row { display: flex; justify-content: flex-end; align-items: flex-end; gap: 24px; margin-top: 40px; page-break-inside: avoid; break-inside: avoid; }
    .doc-stamp-box {
        width: 64mm; height: 30mm; border: 1px dashed #B3A9AF; border-radius: 6px;
        display: flex; align-items: flex-start; justify-content: center; padding-top: 4px;
        font-size: 9px; color: #B3A9AF; text-transform: uppercase; letter-spacing: .5px;
    }
    .doc-canceled {
        margin: 0 0 12px; padding: 8px 12px; border: 2px solid #C2445A; border-radius: 6px;
        color: #C2445A; font-weight: 700; text-align: center; letter-spacing: 1px;
    }
    .doc-cut { margin: 26px 0; border-top: 1px dashed #B3A9AF; text-align: center; font-size: 9px; color: #B3A9AF; }
    @media screen {
        body { background: #F1ECEE; }
        .doc { background: #fff; margin: 12px auto; padding: 22px 26px; box-shadow: 0 1px 4px rgba(0,0,0,.12); }
    }
    @media print {
        .doc { padding: 0; }
    }
`;

const escapeHtml = (value) => String(value ?? '')
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;');

/** Converte um elemento React (o documento) em uma página HTML completa e autônoma. */
export const renderDocumentHtml = (element, { title = 'Documento' } = {}) => [
    '<!DOCTYPE html><html lang="pt-BR"><head><meta charset="utf-8">',
    `<title>${escapeHtml(title)}</title>`,
    `<style>${DOCUMENT_CSS}</style>`,
    '</head><body>',
    ReactDOMServer.renderToStaticMarkup(element),
    '</body></html>',
].join('');

/** Nome de arquivo seguro: "Recibo 12 - Maria da Silva" -> "Recibo_12_-_Maria_da_Silva". */
export const toFileName = (value) => String(value ?? 'documento')
    .normalize('NFD').replace(/[̀-ͯ]/g, '')
    .replace(/[^\w\- ]+/g, '')
    .trim()
    .replace(/\s+/g, '_') || 'documento';

/**
 * Abre a janela de impressão do navegador para o HTML informado (num iframe oculto).
 * `fileName` vira o título do documento, que os navegadores usam como nome
 * sugerido ao escolher "Salvar como PDF".
 */
export const printHtml = (html, { fileName } = {}) => new Promise((resolve) => {
    const iframe = document.createElement('iframe');
    iframe.setAttribute('aria-hidden', 'true');
    Object.assign(iframe.style, { position: 'fixed', right: '0', bottom: '0', width: '0', height: '0', border: '0' });

    const previousTitle = document.title;
    let done = false;

    const finish = () => {
        if (done) return;
        done = true;
        document.title = previousTitle;
        // Remoção tardia: em navegadores onde print() não bloqueia (ex.: Safari)
        // o diálogo ainda pode estar aberto usando o iframe (que é invisível).
        setTimeout(() => iframe.remove(), 60000);
        resolve();
    };

    iframe.onload = () => {
        const win = iframe.contentWindow;
        if (!win) {
            finish();
            return;
        }
        if (fileName) {
            document.title = fileName;
            win.document.title = fileName;
        }
        win.addEventListener('afterprint', finish);
        win.focus();
        win.print();
        // Em Chrome/Firefox print() bloqueia até o diálogo fechar; o fallback cobre os demais.
        setTimeout(finish, 500);
    };

    document.body.appendChild(iframe);
    iframe.srcdoc = html;
});
