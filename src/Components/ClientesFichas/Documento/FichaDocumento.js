import React from 'react';
import { FORMAT_DATA_PT_BR } from '../../../functions/index.js';
import { DocumentoLayout, DocGrid, DocSection, DocSignatures, companyFromFilial } from '../../Documento/index.js';
import { agruparRespostas, dadosCliente, statusFichaLabel, nomeProfissional } from '../fichaUtils.js';

/** Ficha do cliente para impressão / PDF (renderizada com renderDocumentHtml). */
const FichaDocumento = ({ record }) => {
    const sigilosa = record?.sigiloso === 'yes';
    const grupos = agruparRespostas(record);
    const profissional = nomeProfissional(record);

    return (
        <DocumentoLayout
            title="Ficha do cliente"
            badge={record?.formulario?.name}
            number={record?.id}
            company={companyFromFilial(record?.filial)}
            confidential={sigilosa}
        >
            {sigilosa && (
                <div className="doc-alert">
                    Ficha sigilosa: contém informações confidenciais do cliente. Não compartilhe sem autorização.
                </div>
            )}

            <DocSection title="Cliente">
                <DocGrid fields={dadosCliente(record?.pessoa)} />
            </DocSection>

            <DocSection title="Atendimento">
                <DocGrid
                    fields={[
                        { label: 'Ficha', value: record?.formulario?.name },
                        { label: 'Profissional', value: profissional },
                        { label: 'Situação', value: statusFichaLabel(record?.status) },
                        { label: 'Abertura', value: FORMAT_DATA_PT_BR(record?.dt_abertura ?? record?.created_at) },
                        { label: 'Finalização', value: FORMAT_DATA_PT_BR(record?.dt_finalizacao) },
                        { label: 'Pessoa de contato', value: record?.name_pessoa_contato },
                        { label: 'Observação', value: record?.observacao, full: true },
                    ]}
                />
            </DocSection>

            {grupos.length === 0 && (
                <DocSection title="Questionário">
                    <p className="doc-text">Nenhuma resposta registrada nesta ficha.</p>
                </DocSection>
            )}

            {grupos.map(({ grupo, respostas }) => (
                <DocSection key={grupo.id} title={grupo.name}>
                    <DocGrid columns={2} fields={respostas} />
                </DocSection>
            ))}

            <p className="doc-text">
                Declaro que as informações acima são verdadeiras e que fui orientado(a) sobre os cuidados e procedimentos indicados.
            </p>

            <DocSignatures names={[record?.pessoa?.name || 'Cliente', profissional || 'Profissional responsável']} />
        </DocumentoLayout>
    );
};

export default FichaDocumento;
