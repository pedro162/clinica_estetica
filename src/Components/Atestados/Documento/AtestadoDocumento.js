import React from 'react';
import { FORMAT_DATA_PT_BR } from '../../../functions/index.js';
import { enderecoPrincipal } from '../../Clientes/constants.js';
import { DocumentoLayout, companyFromFilial, todayLongPtBr } from '../../Documento/index.js';
import { tituloAtestado, nomeProfissionalAtestado } from '../constants.js';

const dataLonga = (iso) => {
    if (!iso) return todayLongPtBr();
    const [ano, mes, dia] = String(iso).slice(0, 10).split('-').map(Number);
    return new Date(ano, mes - 1, dia).toLocaleDateString('pt-BR', { day: 'numeric', month: 'long', year: 'numeric' });
};

/**
 * Atestado / declaração para impressão: texto gravado, CID (só com autorização),
 * local e data, e a área de assinatura com espaço para o carimbo do profissional.
 */
const AtestadoDocumento = ({ record }) => {
    const cancelado = record?.status === 'cancelado';
    const profissional = nomeProfissionalAtestado(record);
    const local = record?.local_emissao || enderecoPrincipal(record?.filial?.pessoa)?.cidade;
    const emissao = String(record?.created_at ?? '').slice(0, 10);

    return (
        <DocumentoLayout
            title={tituloAtestado(record?.tipo) || 'Atestado'}
            number={record?.id ? `A${record.id}` : undefined}
            company={companyFromFilial(record?.filial)}
        >
            {cancelado && (
                <div className="doc-canceled">
                    DOCUMENTO CANCELADO{record?.dt_cancelamento ? ` EM ${FORMAT_DATA_PT_BR(record.dt_cancelamento)}` : ''} — SEM VALIDADE
                </div>
            )}

            {String(record?.texto ?? '').split(/\n+/).filter((paragrafo) => paragrafo.trim()).map((paragrafo, index) => (
                <p key={index} className="doc-body-text">{paragrafo.trim()}</p>
            ))}

            {record?.exibir_cid === 'yes' && record?.cid && (
                <p className="doc-cid">
                    <strong>CID:</strong> {record.cid} <small>(informado com autorização do paciente)</small>
                </p>
            )}

            <p className="doc-place-date">{[local, dataLonga(emissao)].filter(Boolean).join(', ')}.</p>

            <div className="doc-stamp-row">
                <div className="doc-signature" style={{ flex: '0 0 72mm', maxWidth: 'none' }}>
                    <div className="doc-signature-line" />
                    <strong>{profissional || 'Profissional responsável'}</strong>
                    {record?.registro_profissional && <><br />{record.registro_profissional}</>}
                </div>
                <div className="doc-stamp-box">Carimbo</div>
            </div>
        </DocumentoLayout>
    );
};

export default AtestadoDocumento;
