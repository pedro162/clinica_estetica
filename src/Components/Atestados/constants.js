import { FORMAT_DATA_PT_BR } from '../../functions/index.js';
import { inteiroPorExtenso } from '../../functions/extenso.js';
import { formatDocumento } from '../Clientes/constants.js';

/** Tipos aceitos pela API (App\Atestado::TIPOS) e o título impresso de cada um. */
export const TIPOS_ATESTADO = [
    { value: 'comparecimento', label: 'Declaração de comparecimento', titulo: 'Declaração de comparecimento' },
    { value: 'afastamento', label: 'Atestado de afastamento', titulo: 'Atestado' },
    { value: 'acompanhante', label: 'Declaração de acompanhante', titulo: 'Declaração de acompanhante' },
    { value: 'aptidao', label: 'Atestado de aptidão', titulo: 'Atestado de aptidão' },
    { value: 'outro', label: 'Outro (texto livre)', titulo: 'Atestado' },
];

export const STATUS_ATESTADO = [
    { label: 'Emitido', value: 'emitido' },
    { label: 'Cancelado', value: 'cancelado' },
];

const labelOf = (list, key = 'label') => (value) => list.find((item) => item.value === value)?.[key] ?? value ?? '';

export const tipoAtestadoLabel = labelOf(TIPOS_ATESTADO);
export const tituloAtestado = labelOf(TIPOS_ATESTADO, 'titulo');
export const statusAtestadoLabel = labelOf(STATUS_ATESTADO);

export const TIPO_ATESTADO_OPTIONS = [{ label: 'Selecione...', value: '' }, ...TIPOS_ATESTADO];
export const TIPO_ATESTADO_FILTER_OPTIONS = [{ label: 'Todos', value: '' }, ...TIPOS_ATESTADO];
export const STATUS_ATESTADO_OPTIONS = [{ label: 'Todos', value: '' }, ...STATUS_ATESTADO];

export const PARENTESCO_OPTIONS = [
    'Mãe', 'Pai', 'Filho(a)', 'Cônjuge', 'Irmão(ã)', 'Avô/Avó', 'Neto(a)', 'Responsável legal', 'Outro',
].map((label) => ({ label, value: label }));

const hora = (value) => (value ? String(value).slice(0, 5) : '');

/** ", das 09:00 às 10:30" / ", às 09:00" / "" */
export const periodoHorario = ({ hr_inicio: inicio, hr_fim: fim }) => {
    if (inicio && fim) return `, das ${hora(inicio)} às ${hora(fim)}`;
    if (inicio) return `, a partir das ${hora(inicio)}`;
    return '';
};

/** "Maria da Silva, CPF 123.456.789-09" */
const identificacao = (pessoa) => {
    const nome = pessoa?.name || '____________________';
    return pessoa?.documento ? `${nome}, CPF/CNPJ ${formatDocumento(pessoa.documento)}` : nome;
};

/**
 * Texto padrão do atestado a partir dos campos do formulário.
 * O texto continua editável; o que for gravado é o que sai impresso.
 */
export const gerarTextoAtestado = (values, { pessoa } = {}) => {
    const data = FORMAT_DATA_PT_BR(values.dt_atendimento) || '___/___/_____';
    const horario = periodoHorario(values);
    const quem = identificacao(pessoa);

    switch (values.tipo) {
        case 'comparecimento':
            return `Declaro, para os devidos fins, que ${quem} esteve em atendimento nesta clínica no dia ${data}${horario}.`;
        case 'afastamento': {
            const dias = Number(values.dias_afastamento) || 0;
            const diasTexto = dias > 0 ? `${dias} (${inteiroPorExtenso(dias)}) ${dias === 1 ? 'dia' : 'dias'}` : '___ dia(s)';
            const inicio = FORMAT_DATA_PT_BR(values.dt_inicio_afastamento || values.dt_atendimento) || data;
            return `Atesto, para os devidos fins, que ${quem} foi atendido(a) nesta clínica no dia ${data}${horario} `
                + `e necessita de afastamento de suas atividades por ${diasTexto}, a partir de ${inicio}.`;
        }
        case 'acompanhante': {
            const acompanhante = [
                values.acompanhante_nome || '____________________',
                values.acompanhante_documento ? `documento ${values.acompanhante_documento}` : '',
            ].filter(Boolean).join(', ');
            const parentesco = values.acompanhante_parentesco ? ` (${String(values.acompanhante_parentesco).toLowerCase()})` : '';
            return `Declaro, para os devidos fins, que ${acompanhante} esteve nesta clínica no dia ${data}${horario}, `
                + `acompanhando ${quem}${parentesco} durante o atendimento.`;
        }
        case 'aptidao':
            return `Atesto, para os devidos fins, que ${quem}, avaliado(a) nesta clínica em ${data}, encontra-se apto(a) `
                + 'para a realização do procedimento indicado, sem contraindicações identificadas na avaliação realizada.';
        default:
            return `Atesto, para os devidos fins, que ${quem} foi atendido(a) nesta clínica no dia ${data}${horario}.`;
    }
};

/**
 * Registro profissional para o carimbo, a partir das especialidades do profissional
 * (pivot espec_prof: org_expedidor + nr_doc). Ex.: "CRBM-GO 12345 · Biomedicina".
 */
export const registroDoProfissional = (profissional) => {
    const especialidades = Array.isArray(profissional?.especialidade) ? profissional.especialidade : [];
    const comRegistro = especialidades.find((esp) => esp?.pivot?.nr_doc) ?? especialidades[0];
    if (!comRegistro) return '';
    const registro = [comRegistro.pivot?.org_expedidor, comRegistro.pivot?.nr_doc].filter(Boolean).join(' ');
    return [registro, comRegistro.name].filter(Boolean).join(' · ');
};

export const nomeProfissionalAtestado = (record) => record?.profissional?.pessoa?.name ?? '';

export const atestadoFileName = (record) => `${tituloAtestado(record?.tipo) || 'Atestado'} ${record?.id ?? ''} - ${record?.pessoa?.name ?? 'cliente'}`;

/** Dados do envio por WhatsApp/e-mail (Documento/EnviarDocumento). */
export const atestadoShare = (record) => (record ? {
    tipo: 'atestado',
    referencia: 'atestados',
    referencia_id: record.id,
    pessoa: record.pessoa,
    titulo: `${tituloAtestado(record.tipo)} nº ${record.id}`,
    empresa: record.filial?.pessoa?.name,
    aviso: record.status === 'cancelado' ? 'Este atestado está CANCELADO; o documento enviado sairá com essa indicação.' : undefined,
} : undefined);

/** Valores iniciais de um atestado de comparecimento a partir de um atendimento (linha da agenda). */
export const atestadoDoAtendimento = (atendimento) => ({
    initialValues: {
        tipo: 'comparecimento',
        pessoa_id: atendimento?.pessoa_id ?? '',
        profissional_id: atendimento?.profissional_id ?? '',
        atendimento_id: atendimento?.id ?? '',
        dt_atendimento: String(atendimento?.dt_inicio ?? '').slice(0, 10),
        hr_inicio: atendimento?.hr_inicio ? String(atendimento.hr_inicio).slice(0, 5) : '',
        hr_fim: atendimento?.hr_fim ? String(atendimento.hr_fim).slice(0, 5) : '',
    },
    displayValues: {
        pessoa: atendimento?.name_pessoa ?? atendimento?.pessoa?.name,
        profissional: atendimento?.name_profissional ?? atendimento?.profissional?.pessoa?.name,
    },
});

/** Converte dt_inicio/dt_fim no filtro dt_periodo ("inicio,fim") da API. */
export const periodoAtestadoToApi = ({ dt_inicio: inicio, dt_fim: fim, ...filters }) => {
    if (!inicio && !fim) return filters;
    return { ...filters, dt_periodo: `${inicio || '1900-01-01'},${fim || '2999-12-31'}` };
};
