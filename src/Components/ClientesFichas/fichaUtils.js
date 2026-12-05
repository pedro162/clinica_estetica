import { FORMAT_DATA_PT_BR } from '../../functions/index.js';
import { formatDocumento, sexoLabel, telefoneDoTipo } from '../Clientes/constants.js';
import { addressFromPessoa } from '../Documento/company.js';

const SEM_GRUPO = { id: 0, name: 'Respostas', nr_ordem: Number.MAX_SAFE_INTEGER };
const ISO_DATE = /^\d{4}-\d{2}-\d{2}$/;
const num = (value) => (Number.isFinite(Number(value)) ? Number(value) : 0);

/** Texto de exibição de uma resposta (múltipla escolha "a;b" -> "a, b"; datas em pt-BR). */
export const formatResposta = (resposta) => {
    const value = String(resposta?.resposta ?? '').trim();
    if (!value) return '';
    const type = resposta?.formitem?.type;
    if (type === 'date' && ISO_DATE.test(value)) return FORMAT_DATA_PT_BR(value);
    if (type === 'checkbox' && value.includes(';')) return value.split(';').map((item) => item.trim()).filter(Boolean).join(', ');
    return value;
};

/** Perguntas longas ocupam a linha toda. */
export const isRespostaLonga = (resposta) => resposta?.formitem?.type === 'textarea' || String(resposta?.resposta ?? '').length > 60;

/**
 * Respostas da ficha agrupadas pelos grupos do formulário, na ordem do construtor
 * (grupo.nr_ordem, depois linha/coluna da pergunta).
 * => [{ grupo: { id, name }, respostas: [{ id, label, value, full }] }]
 */
export const agruparRespostas = (record) => {
    const grupos = new Map();

    (record?.resposta ?? [])
        .filter((resposta) => resposta?.formitem)
        .sort((a, b) => num(a.formitem.nr_linha) - num(b.formitem.nr_linha)
            || num(a.formitem.nr_coluna) - num(b.formitem.nr_coluna)
            || num(a.formitem.id) - num(b.formitem.id))
        .forEach((resposta) => {
            const grupo = resposta.formitem.grupo ?? SEM_GRUPO;
            if (!grupos.has(grupo.id)) grupos.set(grupo.id, { grupo, respostas: [] });
            grupos.get(grupo.id).respostas.push({
                id: resposta.id,
                label: resposta.formitem.label || resposta.formitem.name,
                value: formatResposta(resposta),
                full: isRespostaLonga(resposta),
            });
        });

    return [...grupos.values()].sort((a, b) => num(a.grupo.nr_ordem) - num(b.grupo.nr_ordem) || num(a.grupo.id) - num(b.grupo.id));
};

/** Dados de identificação do cliente da ficha. */
export const dadosCliente = (pessoa) => [
    { label: 'Nome', value: pessoa?.name },
    { label: 'CPF / CNPJ', value: pessoa?.documento ? formatDocumento(pessoa.documento) : '' },
    { label: 'Nascimento', value: FORMAT_DATA_PT_BR(pessoa?.nascimento_fundacao) },
    { label: 'Sexo', value: pessoa?.sexo ? sexoLabel(pessoa.sexo) : '' },
    { label: 'Celular', value: telefoneDoTipo(pessoa, 'celular') },
    { label: 'E-mail', value: pessoa?.email },
    { label: 'Endereço', value: addressFromPessoa(pessoa), full: true },
];

export const statusFichaLabel = (status) => {
    const labels = { aberto: 'Aberta', aberta: 'Aberta', finalizado: 'Finalizada', finalizada: 'Finalizada', cancelado: 'Cancelada' };
    return labels[String(status ?? '').toLowerCase()] ?? status ?? '';
};

export const nomeProfissional = (record) => record?.profissional?.pessoa?.name ?? record?.name_profissional ?? '';

/** Dados do envio da ficha por WhatsApp/e-mail (veja Documento/EnviarDocumento). */
export const fichaShare = (record) => (record ? {
    tipo: 'ficha',
    referencia: 'pessoa_formularios',
    referencia_id: record.id,
    pessoa: record.pessoa,
    titulo: `Ficha nº ${record.id}${record.formulario?.name ? ` - ${record.formulario.name}` : ''}`,
    empresa: record.filial?.pessoa?.name,
    aviso: record.sigiloso === 'yes'
        ? 'Ficha sigilosa: confira o destinatário antes de enviar. Quem tiver o link poderá abrir a ficha até ele expirar.'
        : undefined,
} : undefined);

export const fichaFileName = (record) => `Ficha ${record?.id ?? ''} - ${record?.pessoa?.name ?? 'cliente'}`;
