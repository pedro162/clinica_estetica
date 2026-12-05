import React from 'react';
import Modal from '../../Utils/Modal/index.js';
import Load from '../../Utils/Load/index.js';
import useErrorAlert from '../../../Hooks/useErrorAlert.js';
import { useRecord } from '../../Crud/index.js';
import ContasReceber from '../../ContasReceber/index.js';
import ContasReceberItem from '../../ContasReceberItem/index.js';
import ContasPagar from '../../ContasPagar/index.js';
import ContasPagarItem from '../../ContasPagarItem/index.js';
import { MOVIMENTACOES_ENDPOINTS } from '../Routes/index.js';
import { referenciaLabel } from '../constants.js';

/** Lançamentos que podem originar uma movimentação: tabela -> como exibir. */
const ORIGENS = {
    conta_recebers: { title: 'Contas a receber', component: ContasReceber },
    conta_pagars: { title: 'Contas a pagar', component: ContasPagar },
};

const SUB_ORIGENS = {
    conta_receber_items: { title: 'Parcela / baixa', component: ContasReceberItem },
    conta_pagar_items: { title: 'Pagamento', component: ContasPagarItem },
};

/**
 * Mostra o lançamento que originou a movimentação
 * (contas a receber/pagar e, quando houver, a parcela/pagamento correspondente).
 */
const Origem = ({ id, onClose }) => {
    const { record, loading, error } = useRecord(MOVIMENTACOES_ENDPOINTS.one, id);

    useErrorAlert(error);

    React.useEffect(() => {
        if (error) onClose && onClose();
        // eslint-disable-next-line react-hooks/exhaustive-deps
    }, [error]);

    const origem = record?.referencia_id ? ORIGENS[record.referencia] : null;
    const subOrigem = record?.sub_referencia_id ? SUB_ORIGENS[record.sub_referencia] : null;
    const OrigemComponent = origem?.component;
    const SubOrigemComponent = subOrigem?.component;

    return (
        <Modal show={true} size="xl" title={`Origem da movimentação nº ${id}`} showHide={onClose} noBtnConcluir={true} labelCanelar="Fechar">
            {(loading || !record) && <Load />}

            {record && origem && (
                <>
                    <h6 className="mt-2">{origem.title}</h6>
                    <OrigemComponent defaultFilters={{ id: record.referencia_id }} />
                </>
            )}

            {record && subOrigem && (
                <>
                    <h6 className="mt-4">{subOrigem.title}</h6>
                    <SubOrigemComponent defaultFilters={{ id: record.sub_referencia_id }} />
                </>
            )}

            {record && !origem && !subOrigem && (
                <div className="alert alert-info py-2 mb-0">
                    {record.referencia
                        ? `Esta movimentação foi gerada por: ${referenciaLabel(record.referencia)} nº ${record.referencia_id}.`
                        : 'Esta movimentação não possui lançamento de origem.'}
                </div>
            )}
        </Modal>
    );
};

export default Origem;
