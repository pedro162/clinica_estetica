import React from 'react';
import { FORMAT_DATA_PT_BR, FORMAT_MONEY } from '../../functions/index.js';
import { valorPorExtenso } from '../../functions/extenso.js';
import DocumentoLayout, { DocSection, DocSignatures, todayLongPtBr } from './DocumentoLayout.js';

const toNumber = (value) => {
    const number = Number(String(value ?? '').replace(',', '.'));
    return Number.isFinite(number) ? number : 0;
};

export const totalPago = (pagamentos) => Math.round(
    (pagamentos.reduce((total, item) => total + toNumber(item.vrPago), 0) + Number.EPSILON) * 100
) / 100;

/** "Fulano, CPF/CNPJ 000" (ou só o nome). */
const Parte = ({ parte }) => (
    <>
        <strong>{parte?.name || '____________________________'}</strong>
        {parte?.documento ? <>, CPF/CNPJ <strong>{parte.documento}</strong></> : null}
    </>
);

/**
 * Recibo genérico de pagamento (usado pelo contas a receber e pelo contas a pagar).
 *
 *  - recebedor: quem recebe o dinheiro e assina o recibo { name, documento }
 *  - pagador:   quem paga { name, documento }
 *  - referente: texto do "referente a ..."
 *  - pagamentos: [{ id, data, forma, descricao, vrPago }]
 *  - saldo: valor ainda em aberto (opcional, exibido no rodapé da tabela)
 *  - company: empresa no cabeçalho (a clínica / filial)
 *  - cidade: local exibido antes da data
 *  - assinaturaComDados: inclui linhas para nome legível e documento do recebedor
 */
const ReciboBase = ({
    numero,
    company,
    recebedor,
    pagador,
    referente,
    pagamentos = [],
    saldo = 0,
    vencimentoSaldo,
    cidade,
    assinaturaComDados = false,
    badge,
}) => {
    const total = totalPago(pagamentos);

    return (
        <DocumentoLayout title="Recibo" number={numero} company={company} badge={badge}>
            <div style={{ textAlign: 'right', marginBottom: 10 }}>
                <span className="doc-amount">R$ {FORMAT_MONEY(total)}</span>
            </div>

            <p className="doc-text">
                <Parte parte={recebedor} /> declara que recebeu de <Parte parte={pagador} /> a importância
                de <strong>R$ {FORMAT_MONEY(total)}</strong> ({valorPorExtenso(total)}), referente
                a <strong>{referente}</strong>,
                {pagamentos.length > 1 ? ' conforme os pagamentos discriminados abaixo' : ' conforme pagamento discriminado abaixo'},
                dando plena e geral quitação do valor recebido.
            </p>

            <DocSection title={pagamentos.length > 1 ? 'Pagamentos' : 'Pagamento'}>
                <table className="doc-table">
                    <thead>
                        <tr>
                            <th>Data</th>
                            <th>Forma de pagamento</th>
                            <th>Descrição</th>
                            <th className="num">Valor</th>
                        </tr>
                    </thead>
                    <tbody>
                        {pagamentos.map((item) => (
                            <tr key={item.id}>
                                <td>{FORMAT_DATA_PT_BR(item.data)}</td>
                                <td>{item.forma || '-'}</td>
                                <td>{item.descricao || '-'}</td>
                                <td className="num">R$ {FORMAT_MONEY(item.vrPago)}</td>
                            </tr>
                        ))}
                    </tbody>
                    <tfoot>
                        <tr>
                            <td colSpan={3}>Total</td>
                            <td className="num">R$ {FORMAT_MONEY(total)}</td>
                        </tr>
                        {saldo > 0 && (
                            <tr>
                                <td colSpan={3}>Saldo em aberto{vencimentoSaldo ? ` (vencimento ${FORMAT_DATA_PT_BR(vencimentoSaldo)})` : ''}</td>
                                <td className="num">R$ {FORMAT_MONEY(saldo)}</td>
                            </tr>
                        )}
                    </tfoot>
                </table>
            </DocSection>

            <p className="doc-place-date">{[cidade, todayLongPtBr()].filter(Boolean).join(', ')}.</p>

            <DocSignatures
                names={[
                    <>
                        {recebedor?.name || 'Recebedor'}
                        {recebedor?.documento && <><br />CPF/CNPJ: {recebedor.documento}</>}
                        <br /><small>(recebedor)</small>
                    </>,
                ]}
            />

            {assinaturaComDados && (
                <div className="doc-grid cols-2" style={{ marginTop: 18 }}>
                    <div className="doc-field">
                        <div className="doc-label">Nome legível de quem assinou</div>
                        <div className="doc-value empty">{' '}</div>
                    </div>
                    <div className="doc-field">
                        <div className="doc-label">RG / CPF de quem assinou</div>
                        <div className="doc-value empty">{' '}</div>
                    </div>
                </div>
            )}
        </DocumentoLayout>
    );
};

export default ReciboBase;
