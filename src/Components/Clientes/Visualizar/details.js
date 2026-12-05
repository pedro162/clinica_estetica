import React from 'react';
import { DetailsList } from '../../Crud/index.js';
import { FORMAT_DATA_PT_BR } from '../../../functions/index.js';
import { formatDocumento, sexoLabel, enderecoPrincipal, telefoneDoTipo } from '../constants.js';

const Details = ({ record }) => (
    <DetailsList
        items={[
            { label: 'Código', value: record?.id },
            { label: 'Nome', value: [record?.name, record?.name_opcional].filter(Boolean).join(' ') },
            { label: 'CPF / CNPJ', value: formatDocumento(record?.documento) },
            { label: 'RG', value: record?.documento_complementar },
            { label: 'Nascimento', value: record?.nascimento_fundacao ? FORMAT_DATA_PT_BR(record.nascimento_fundacao) : null },
            { label: 'Sexo', value: sexoLabel(record?.sexo) },
            { label: 'Grupo', value: record?.grupo?.[0]?.name },
            { label: 'E-mail', value: record?.email },
            { label: 'Celular', value: telefoneDoTipo(record, 'celular') },
            { label: 'Telefone', value: telefoneDoTipo(record, 'fixo') },
            {
                label: 'Endereço',
                full: true,
                value: (() => {
                    const endereco = enderecoPrincipal(record);
                    if (!endereco) return null;
                    return [
                        [endereco.logradouro, endereco.numero].filter(Boolean).join(', '),
                        endereco.complemento,
                        endereco.bairro,
                        [endereco.cidade, endereco.estado_logradouro?.sigla].filter(Boolean).join(' - '),
                        endereco.cep,
                    ].filter(Boolean).join(' | ');
                })(),
            },
            { label: 'Criado em', value: FORMAT_DATA_PT_BR(record?.created_at) },
        ]}
    />
);

export default Details;
