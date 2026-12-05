/**
 * Documentos imprimíveis (ficha do cliente, recibo...).
 *
 *   const html = renderDocumentHtml(<MeuDocumento record={record} />, { title });
 *   <DocumentoModal title="Recibo" html={html} fileName="Recibo 12" onClose={...} />
 */
export { default as DocumentoModal, useDocumentoActions } from './DocumentoModal.js';
export { default as DocumentoLayout, DocField, DocGrid, DocSection, DocSignatures, nowPtBr, todayLongPtBr } from './DocumentoLayout.js';
export { renderDocumentHtml, printHtml, toFileName, DOCUMENT_CSS } from './printDocument.js';
export { companyFromFilial, addressFromPessoa } from './company.js';
export { default as ReciboBase, totalPago } from './ReciboBase.js';
export { default as ReciboModal } from './ReciboModal.js';
export { default as EnviarDocumento } from './EnviarDocumento.js';
