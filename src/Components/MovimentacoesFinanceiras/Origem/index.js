import React from 'react';
import Modal from '../../Utils/Modal/index.js';
import Load from '../../Utils/Load/index.js';
import useErrorAlert from '../../../Hooks/useErrorAlert.js';
import { useRecord } from '../../Crud/index.js';
import ContasReceber from '../../ContasReceber/index.js';
import ContasReceberItem from '../../ContasReceberItem/index.js';
import { MOVIMENTACOES_ENDPOINTS } from '../Routes/index.js';
import { referenciaLabel } from '../constants.js';

/**
 * Mostra o lançamento que originou a movimentação
 * (contas a receber e, quando houver, a parcela/baixa correspondente).
 */
const Origem = ({ id, onClose }) => {
    const { record, loading, error } = useRecord(MOVIMENTACOES_ENDPOINTS.one, id);

    useErrorAlert(error);

    React.useEffect(() => {
        if (error) onClose && onClose();
        // eslint-disable-next-line react-hooks/exhaustive-deps
    }, [error]);

    const isContaReceber = record?.referencia === 'conta_recebers' && record?.referencia_id;
    const isItem = record?.sub_referencia === 'conta_receber_items' && record?.sub_referencia_id;

    return (
        <Modal show={true} size="xl" title={`Origem da movimentação nº ${id}`} showHide={onClose} noBtnConcluir={true} labelCanelar="Fechar">
            {(loading || !record) && <Load />}

            {record && isContaReceber && (
                <>
                    <h6 className="mt-2">Contas a receber</h6>
                    <ContasReceber defaultFilters={{ id: record.referencia_id }} />
                </>
            )}

            {record && isItem && (
                <>
                    <h6 className="mt-4">Parcela / baixa</h6>
                    <ContasReceberItem defaultFilters={{ id: record.sub_referencia_id }} />
                </>
            )}

            {record && !isContaReceber && !isItem && (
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
