import React from 'react';
import useFetch from '../../Hooks/useFetch.js';
import useErrorAlert from '../../Hooks/useErrorAlert.js';
import { UserContex } from '../../Context/UserContex.js';
import { getList } from '../../functions/apiData.js';
import { useRecord } from '../Crud/hooks.js';
import DocumentoModal from './DocumentoModal.js';
import { renderDocumentHtml } from './printDocument.js';

/** Baixas pagas (não estornadas) de uma conta, em ordem de pagamento. */
const usePagamentos = ({ fetchItens, filtroConta, contaId, dataPagamento }) => {
    const { getToken } = React.useContext(UserContex);
    const { request, loading, error } = useFetch();
    const [itens, setItens] = React.useState(null);

    React.useEffect(() => {
        let active = true;
        const load = async () => {
            const { url, options } = fetchItens({ [filtroConta]: contaId, status: 'pago' }, getToken());
            const { json } = await request(url, options);
            if (active) setItens(getList(json));
        };
        if (Number(contaId) > 0) load();
        return () => { active = false; };
        // eslint-disable-next-line react-hooks/exhaustive-deps
    }, [contaId]);

    const pagamentos = (itens ?? [])
        .filter((item) => item.status === 'pago' && Number(item.vrPago) > 0)
        .sort((a, b) => String(dataPagamento(a)).localeCompare(String(dataPagamento(b))) || a.id - b.id);

    return { pagamentos, loading: loading || itens === null, error };
};

/**
 * Modal de recibo de uma conta (receber ou pagar): carrega a conta e as baixas pagas
 * e mostra o documento com "Baixar PDF" e "Imprimir".
 *
 *  - fetchConta(id, token) / fetchItens(filtros, token): endpoints
 *  - filtroConta: nome do filtro das baixas pela conta (ex.: 'conta_pagar_id')
 *  - itemId: emite o recibo de uma única baixa
 *  - dataPagamento(item): data usada para ordenar
 *  - renderDocumento({ conta, pagamentos, parcial }): elemento do documento
 *  - fileName(conta), title(conta): nome do arquivo e título do modal
 *  - share(conta, { parcial }): dados do envio por WhatsApp/e-mail (opcional; veja EnviarDocumento)
 */
const ReciboModal = ({
    contaId,
    itemId,
    fetchConta,
    fetchItens,
    filtroConta,
    dataPagamento,
    renderDocumento,
    fileName,
    title,
    share,
    onClose,
}) => {
    const conta = useRecord(fetchConta, contaId);
    const { pagamentos: todos, loading, error } = usePagamentos({ fetchItens, filtroConta, contaId, dataPagamento });
    const pagamentos = itemId ? todos.filter((item) => String(item.id) === String(itemId)) : todos;
    const carregando = conta.loading || loading;
    const semPagamentos = !carregando && Boolean(conta.record) && pagamentos.length === 0;
    const nomeArquivo = fileName(conta.record);

    useErrorAlert(conta.error || error);

    React.useEffect(() => {
        if (conta.error || error) onClose && onClose();
        // eslint-disable-next-line react-hooks/exhaustive-deps
    }, [conta.error, error]);

    const html = React.useMemo(
        () => (carregando || !conta.record || pagamentos.length === 0
            ? ''
            : renderDocumentHtml(renderDocumento({ conta: conta.record, pagamentos, parcial: Boolean(itemId) }), { title: nomeArquivo })),
        // eslint-disable-next-line react-hooks/exhaustive-deps
        [carregando, conta.record, pagamentos.map((item) => item.id).join(',')]
    );

    return (
        <DocumentoModal
            title={title(conta.record)}
            html={html}
            fileName={nomeArquivo}
            loading={carregando}
            onClose={onClose}
            share={share && conta.record ? share(conta.record, { parcial: Boolean(itemId) }) : undefined}
        >
            {semPagamentos && (
                <div className="alert alert-warning mb-0">
                    Não há pagamentos registrados para emitir o recibo. Faça a baixa primeiro.
                </div>
            )}
        </DocumentoModal>
    );
};

export default ReciboModal;
