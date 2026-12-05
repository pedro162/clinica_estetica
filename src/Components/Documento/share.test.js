import { toWhatsAppNumber, whatsAppUrl, mensagemPadrao, textoWhatsApp, contatosDaPessoa } from './share.js';

describe('envio de documentos', () => {
    test('normaliza o número do WhatsApp com DDI 55', () => {
        expect(toWhatsAppNumber('(62) 99999-8888')).toBe('5562999998888');
        expect(toWhatsAppNumber('6233334444')).toBe('556233334444');
        expect(toWhatsAppNumber('+55 62 99999-8888')).toBe('5562999998888');
    });

    test('monta o link wa.me com o texto codificado', () => {
        expect(whatsAppUrl('62999998888', 'Olá & até')).toBe('https://wa.me/5562999998888?text=Ol%C3%A1%20%26%20at%C3%A9');
    });

    test('mensagem padrão usa o primeiro nome e o título', () => {
        expect(mensagemPadrao({ pessoa: { name: 'Maria da Silva' }, titulo: 'Recibo 12' })).toMatch(/^Olá, Maria! Segue o documento "Recibo 12"/);
        expect(mensagemPadrao({})).toMatch(/^Olá! Segue o seu documento/);
    });

    test('texto do WhatsApp inclui link e validade', () => {
        const texto = textoWhatsApp({ mensagem: 'Olá!', url: 'https://api/x', expiresAt: '2026-12-12T10:00:00-03:00' });
        expect(texto).toBe('Olá!\n\nhttps://api/x\n\n(link válido até 12/12/2026)');
    });

    test('contatos padrão vêm do cadastro da pessoa', () => {
        const pessoa = { email: 'm@x.com', telefone: [{ tipo: 'fixo', numero: '6233334444' }, { tipo: 'celular', numero: '62999998888' }] };
        expect(contatosDaPessoa(pessoa)).toEqual({ email: 'm@x.com', whatsapp: '62999998888' });
    });
});
