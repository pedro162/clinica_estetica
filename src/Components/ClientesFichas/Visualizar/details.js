import React from 'react';
import { DetailsList, StatusBadge, estilosCrud } from '../../Crud/index.js';
import { FORMAT_DATA_PT_BR } from '../../../functions/index.js';
import { yesNo } from '../../../functions/apiData.js';
import { agruparRespostas, dadosCliente, statusFichaLabel, nomeProfissional } from '../fichaUtils.js';

/** Ficha do cliente na tela: identificação, atendimento e respostas por grupo. */
const Details = ({ record }) => {
    const grupos = agruparRespostas(record);

    return (
        <>
            {record?.sigiloso === 'yes' && (
                <div className="alert alert-warning py-2" role="alert">
                    Ficha <strong>sigilosa</strong>: contém informações confidenciais do cliente.
                </div>
            )}

            <div className={estilosCrud.formSection}>Cliente</div>
            <DetailsList items={dadosCliente(record?.pessoa)} />

            <div className={estilosCrud.formSection}>Atendimento</div>
            <DetailsList
                items={[
                    { label: 'Código', value: record?.id },
                    { label: 'Ficha', value: record?.formulario?.name },
                    { label: 'Profissional', value: nomeProfissional(record) || record?.profissional_id },
                    { label: 'Situação', value: record?.status ? <StatusBadge value={record.status} label={statusFichaLabel(record.status)} /> : null },
                    { label: 'Sigilosa', value: yesNo(record?.sigiloso) },
                    { label: 'Pessoa de contato', value: record?.name_pessoa_contato },
                    { label: 'Abertura', value: FORMAT_DATA_PT_BR(record?.dt_abertura ?? record?.created_at) },
                    { label: 'Finalização', value: FORMAT_DATA_PT_BR(record?.dt_finalizacao) },
                    { label: 'Observação', value: record?.observacao, full: true },
                ]}
            />

            {grupos.length === 0 && <p className="text-muted mt-3">Nenhuma resposta registrada nesta ficha.</p>}

            {grupos.map(({ grupo, respostas }) => (
                <React.Fragment key={grupo.id}>
                    <div className={estilosCrud.formSection}>{grupo.name}</div>
                    <DetailsList items={respostas} />
                </React.Fragment>
            ))}
        </>
    );
};

export default Details;
