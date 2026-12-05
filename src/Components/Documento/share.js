import { BRAND } from '../../theme/brand.js';
import { telefoneDoTipo } from '../Clientes/constants.js';

export const onlyDigits = (value) => String(value ?? '').replace(/\D/g, '');

/** Número para o wa.me: só dígitos, com DDI 55 quando vier só DDD + número. */
export const toWhatsAppNumber = (value) => {
    const digits = onlyDigits(value);
    if (digits.length === 10 || digits.length === 11) return `55${digits}`;
    return digits;
};

export const whatsAppUrl = (numero, texto) => `https://wa.me/${toWhatsAppNumber(numero)}?text=${encodeURIComponent(texto)}`;

export const primeiroNome = (nome) => String(nome ?? '').trim().split(/\s+/)[0] ?? '';

export const formatValidade = (iso) => {
    const data = new Date(iso);
    return Number.isNaN(data.getTime()) ? '' : data.toLocaleDateString('pt-BR');
};

/** Destinos padrão a partir da pessoa (cliente, beneficiário...). */
export const contatosDaPessoa = (pessoa) => ({
    email: pessoa?.email ?? '',
    whatsapp: telefoneDoTipo(pessoa, 'celular') || telefoneDoTipo(pessoa, 'fixo') || '',
});

/** Mensagem padrão do envio. */
export const mensagemPadrao = ({ pessoa, titulo }) => {
    const nome = primeiroNome(pessoa?.name);
    return `Olá${nome ? `, ${nome}` : ''}! Segue ${titulo ? `o documento "${titulo}"` : 'o seu documento'} da ${BRAND.name}.`;
};

/** Texto final do WhatsApp: mensagem + link + validade. */
export const textoWhatsApp = ({ mensagem, url, expiresAt }) => [
    String(mensagem ?? '').trim(),
    url,
    expiresAt ? `(link válido até ${formatValidade(expiresAt)})` : '',
].filter(Boolean).join('\n\n');
