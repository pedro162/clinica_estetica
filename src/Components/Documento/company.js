import { enderecoPrincipal, formatDocumento, telefoneDoTipo } from '../Clientes/constants.js';

/** Endereço principal de uma pessoa em uma linha (ex.: "Rua A, 10 - Centro - Goiânia - GO - CEP 74000-000"). */
export const addressFromPessoa = (pessoa) => {
    const endereco = enderecoPrincipal(pessoa);
    if (!endereco) return '';
    const rua = [endereco.logradouro, endereco.numero].filter(Boolean).join(', ');
    return [
        rua,
        endereco.complemento,
        endereco.bairro,
        [endereco.cidade, endereco.estado_logradouro?.sigla].filter(Boolean).join(' - '),
        endereco.cep ? `CEP ${endereco.cep}` : '',
    ].filter(Boolean).join(' - ');
};

/** Dados da empresa exibidos no cabeçalho dos documentos, a partir da filial do registro. */
export const companyFromFilial = (filial, fallbackName = '') => {
    const pessoa = filial?.pessoa;
    return {
        name: pessoa?.name ?? filial?.name ?? fallbackName,
        document: pessoa?.documento ? formatDocumento(pessoa.documento) : '',
        address: addressFromPessoa(pessoa),
        phone: telefoneDoTipo(pessoa, 'celular') || telefoneDoTipo(pessoa, 'fixo'),
    };
};
