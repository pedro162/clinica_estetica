import { inteiroPorExtenso, valorPorExtenso } from './extenso.js';

describe('inteiroPorExtenso', () => {
    it.each([
        [0, 'zero'],
        [1, 'um'],
        [15, 'quinze'],
        [21, 'vinte e um'],
        [100, 'cem'],
        [101, 'cento e um'],
        [999, 'novecentos e noventa e nove'],
        [1000, 'mil'],
        [1005, 'mil e cinco'],
        [1200, 'mil e duzentos'],
        [1250, 'mil duzentos e cinquenta'],
        [2000, 'dois mil'],
        [21345, 'vinte e um mil trezentos e quarenta e cinco'],
        [1000000, 'um milhão'],
        [2500000, 'dois milhões e quinhentos mil'],
    ])('%i => %s', (numero, esperado) => {
        expect(inteiroPorExtenso(numero)).toBe(esperado);
    });
});

describe('valorPorExtenso', () => {
    it.each([
        [0, 'zero real'],
        [1, 'um real'],
        [0.01, 'um centavo'],
        [0.5, 'cinquenta centavos'],
        [2, 'dois reais'],
        [150.75, 'cento e cinquenta reais e setenta e cinco centavos'],
        [1250.5, 'mil duzentos e cinquenta reais e cinquenta centavos'],
        [1000000, 'um milhão de reais'],
        ['89.9', 'oitenta e nove reais e noventa centavos'],
    ])('%s => %s', (valor, esperado) => {
        expect(valorPorExtenso(valor)).toBe(esperado);
    });
});
