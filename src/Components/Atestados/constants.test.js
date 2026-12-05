import { gerarTextoAtestado, registroDoProfissional, periodoHorario, tituloAtestado, periodoAtestadoToApi } from './constants.js';

const pessoa = { name: 'Maria da Silva', documento: '12345678909' };

describe('textos padrão dos atestados', () => {
    test('comparecimento com horário', () => {
        expect(gerarTextoAtestado({ tipo: 'comparecimento', dt_atendimento: '2026-12-05', hr_inicio: '09:00', hr_fim: '10:30' }, { pessoa }))
            .toBe('Declaro, para os devidos fins, que Maria da Silva, CPF/CNPJ 123.456.789-09 esteve em atendimento nesta clínica no dia 05/12/2026, das 09:00 às 10:30.');
    });

    test('afastamento com dias por extenso e início', () => {
        const texto = gerarTextoAtestado({ tipo: 'afastamento', dt_atendimento: '2026-12-05', dias_afastamento: 3, dt_inicio_afastamento: '2026-12-06' }, { pessoa });
        expect(texto).toContain('por 3 (três) dias, a partir de 06/12/2026.');
        expect(gerarTextoAtestado({ tipo: 'afastamento', dt_atendimento: '2026-12-05', dias_afastamento: 1 }, { pessoa })).toContain('por 1 (um) dia, a partir de 05/12/2026.');
    });

    test('acompanhante identifica quem acompanhou e o parentesco', () => {
        const texto = gerarTextoAtestado({
            tipo: 'acompanhante', dt_atendimento: '2026-12-05', hr_inicio: '14:00',
            acompanhante_nome: 'João Souza', acompanhante_documento: 'RG 1234', acompanhante_parentesco: 'Cônjuge',
        }, { pessoa });
        expect(texto).toBe('Declaro, para os devidos fins, que João Souza, documento RG 1234 esteve nesta clínica no dia 05/12/2026, a partir das 14:00, '
            + 'acompanhando Maria da Silva, CPF/CNPJ 123.456.789-09 (cônjuge) durante o atendimento.');
    });

    test('sem cliente/data deixa lacunas para preencher', () => {
        expect(gerarTextoAtestado({ tipo: 'outro' })).toContain('____________________ foi atendido(a) nesta clínica no dia ___/___/_____.');
    });

    test('horário e títulos', () => {
        expect(periodoHorario({ hr_inicio: '08:00:00', hr_fim: '09:15:00' })).toBe(', das 08:00 às 09:15');
        expect(periodoHorario({})).toBe('');
        expect(tituloAtestado('acompanhante')).toBe('Declaração de acompanhante');
        expect(tituloAtestado('afastamento')).toBe('Atestado');
    });
});

test('registro do profissional para o carimbo', () => {
    expect(registroDoProfissional({
        especialidade: [{ name: 'Estética', pivot: {} }, { name: 'Biomedicina', pivot: { org_expedidor: 'CRBM-GO', nr_doc: '12345' } }],
    })).toBe('CRBM-GO 12345 · Biomedicina');
    expect(registroDoProfissional({ especialidade: [] })).toBe('');
    expect(registroDoProfissional(null)).toBe('');
});

test('filtro de período', () => {
    expect(periodoAtestadoToApi({ dt_inicio: '2026-12-01', tipo: 'afastamento' })).toEqual({ tipo: 'afastamento', dt_periodo: '2026-12-01,2999-12-31' });
    expect(periodoAtestadoToApi({ tipo: '' })).toEqual({ tipo: '' });
});
