import React from 'react';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faPlus } from '@fortawesome/free-solid-svg-icons';
import useFetch from '../../../Hooks/useFetch.js';
import useErrorAlert from '../../../Hooks/useErrorAlert.js';
import { UserContex } from '../../../Context/UserContex.js';
import { getList } from '../../../functions/apiData.js';
import Modal from '../../Utils/Modal/index.js';
import Load from '../../Utils/Load/index.js';
import ContasReceber from '../../ContasReceber/index.js';
import CadastrarContaReceber from '../../ContasReceber/Cadastrar/index.js';
import { CONTAS_RECEBER_ENDPOINTS } from '../../ContasReceber/Routes/index.js';
import { toISODate, today } from '../../Agenda/dateUtils.js';
import { valorTotalAtendimento, descricaoCobrancaAtendimento } from '../constants.js';

export const REFERENCIA_ATENDIMENTO = 'atendimentos';

/**
 * Cobrança (contas a receber) de um atendimento.
 *
 *  - Sem cobrança lançada: abre o lançamento já preenchido (cliente, filial, total,
 *    descrição e vínculo referencia = "atendimentos").
 *  - Com cobrança: lista as contas do atendimento, onde é possível receber (baixar)
 *    e emitir o recibo; ainda permite lançar outra cobrança.
 *
 * `atendimento`: linha da listagem ou registro do info (id, pessoa_id, filial_id, valores...).
 * `valor`: total a cobrar (padrão: valor + acréscimo - desconto do atendimento).
 */
const GerarCobranca = ({ atendimento, valor, onClose }) => {
    const { getToken } = React.useContext(UserContex);
    const { request, error } = useFetch();
    const [mode, setMode] = React.useState('checking'); // checking | form | list
    const savedRef = React.useRef(false);
    const hasChargeRef = React.useRef(false);

    useErrorAlert(error);

    const filters = React.useMemo(
        () => ({ referencia: REFERENCIA_ATENDIMENTO, referencia_id: String(atendimento.id) }),
        [atendimento.id]
    );

    React.useEffect(() => {
        let active = true;
        const check = async () => {
            const { url, options } = CONTAS_RECEBER_ENDPOINTS.all({ ...filters, limite: 1 }, getToken());
            const { json, error: checkError } = await request(url, options);
            if (!active) return;
            if (checkError) {
                onClose && onClose();
                return;
            }
            hasChargeRef.current = getList(json).length > 0;
            setMode(hasChargeRef.current ? 'list' : 'form');
        };
        check();
        return () => { active = false; };
        // eslint-disable-next-line react-hooks/exhaustive-deps
    }, [filters]);

    const total = valor ?? valorTotalAtendimento(atendimento);
    const nomeCliente = atendimento.name_pessoa ?? atendimento.pessoa?.name;

    if (mode === 'checking') {
        return (
            <Modal show={true} title={`Cobrança do atendimento nº ${atendimento.id}`} showHide={onClose} noBtnConcluir={true} labelCanelar="Fechar">
                <Load />
            </Modal>
        );
    }

    if (mode === 'form') {
        return (
            <CadastrarContaReceber
                title={`Cobrança do atendimento nº ${atendimento.id}${nomeCliente ? ` · ${nomeCliente}` : ''}`}
                initialValues={{
                    pessoa_id: atendimento.pessoa_id ?? '',
                    filial_id: atendimento.filial_id ?? '',
                    vrLiquido: total > 0 ? total : '',
                    dtVencimento: toISODate(today()),
                    descricao: descricaoCobrancaAtendimento(atendimento),
                    referencia: REFERENCIA_ATENDIMENTO,
                    referencia_id: String(atendimento.id),
                }}
                displayValues={{ pessoa: nomeCliente, filial: atendimento.name_filial }}
                // Depois de lançar, mostra a cobrança para já receber e emitir o recibo.
                onSaved={() => {
                    savedRef.current = true;
                    hasChargeRef.current = true;
                    setMode('list');
                }}
                onClose={() => {
                    const saved = savedRef.current;
                    savedRef.current = false;
                    if (saved) return;
                    // Cancelou o lançamento: volta para a lista (se houver cobrança) ou fecha.
                    if (hasChargeRef.current) setMode('list');
                    else if (onClose) onClose();
                }}
            />
        );
    }

    return (
        <Modal
            show={true}
            size="xl"
            title={`Cobrança do atendimento nº ${atendimento.id}${nomeCliente ? ` · ${nomeCliente}` : ''}`}
            showHide={onClose}
            noBtnConcluir={true}
            labelCanelar="Fechar"
            bottomButtons={[{
                label: 'Lançar outra cobrança',
                icon: <FontAwesomeIcon icon={faPlus} />,
                acao: () => setMode('form'),
                propsAcoes: { variant: 'outline-primary', size: 'sm' },
            }]}
        >
            <p className="text-muted mb-2">
                Clique na cobrança para <strong>receber (baixar)</strong> o pagamento ou emitir o <strong>recibo</strong>.
            </p>
            <ContasReceber defaultFilters={filters} />
        </Modal>
    );
};

export default GerarCobranca;
