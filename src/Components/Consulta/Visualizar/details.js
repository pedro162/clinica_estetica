import React from 'react';
import { DetailsList } from '../../Crud/index.js';
import { FORMAT_DATA_PT_BR, FORMAT_MONEY } from '../../../functions/index.js';
import { tipoAtendimentoLabel, prioridadeLabel, statusAtendimentoLabel, valorTotalAtendimento } from '../constants.js';

const Details = ({ record }) => (
    <DetailsList
        items={[
            { label: 'Código', value: record?.id },
            { label: 'Status', value: statusAtendimentoLabel(record?.status) },
            { label: 'Cliente', value: record?.name_pessoa ?? record?.pessoa?.name ?? record?.pessoa_id },
            { label: 'Pessoa atendida', value: record?.name_atendido },
            { label: 'Profissional', value: record?.name_profissional ?? record?.profissional?.pessoa?.name ?? record?.profissional_id },
            { label: 'Filial', value: record?.filial_id },
            { label: 'Tipo', value: tipoAtendimentoLabel(record?.tipo) },
            { label: 'Prioridade', value: prioridadeLabel(record?.prioridade) },
            { label: 'Início', value: `${FORMAT_DATA_PT_BR(record?.dt_inicio)} ${record?.hr_inicio ?? ''}` },
            { label: 'Término', value: record?.dt_fim ? `${FORMAT_DATA_PT_BR(record.dt_fim)} ${record?.hr_fim ?? ''}` : null },
            ...(record?.status === 'finalizado' ? [
                { label: 'Valor', value: FORMAT_MONEY(record?.vr_atendimento) },
                { label: 'Total cobrado', value: FORMAT_MONEY(valorTotalAtendimento(record)) },
            ] : []),
            { label: 'Observação', value: record?.historico, full: true },
            { label: 'Motivo do cancelamento', value: record?.ds_cancelamento, full: true },
            { label: 'Criado em', value: FORMAT_DATA_PT_BR(record?.created_at) },
        ]}
    />
);

export default Details;
