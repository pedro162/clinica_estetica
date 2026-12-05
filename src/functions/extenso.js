const UNIDADES = ['', 'um', 'dois', 'três', 'quatro', 'cinco', 'seis', 'sete', 'oito', 'nove'];
const DEZ_A_DEZENOVE = ['dez', 'onze', 'doze', 'treze', 'quatorze', 'quinze', 'dezesseis', 'dezessete', 'dezoito', 'dezenove'];
const DEZENAS = ['', '', 'vinte', 'trinta', 'quarenta', 'cinquenta', 'sessenta', 'setenta', 'oitenta', 'noventa'];
const CENTENAS = ['', 'cento', 'duzentos', 'trezentos', 'quatrocentos', 'quinhentos', 'seiscentos', 'setecentos', 'oitocentos', 'novecentos'];

/** Escala: [singular, plural] (índice = grupo de 3 dígitos). */
const ESCALAS = [
    ['', ''],
    ['mil', 'mil'],
    ['milhão', 'milhões'],
    ['bilhão', 'bilhões'],
    ['trilhão', 'trilhões'],
];

/** 0..999 por extenso ('' para zero). */
const ate999 = (numero) => {
    if (numero === 0) return '';
    if (numero === 100) return 'cem';

    const centena = Math.floor(numero / 100);
    const resto = numero % 100;
    const partes = [];

    if (centena) partes.push(CENTENAS[centena]);

    if (resto >= 10 && resto < 20) {
        partes.push(DEZ_A_DEZENOVE[resto - 10]);
    } else if (resto) {
        const dezena = Math.floor(resto / 10);
        const unidade = resto % 10;
        if (dezena) partes.push(DEZENAS[dezena]);
        if (unidade) partes.push(UNIDADES[unidade]);
    }

    return partes.join(' e ');
};

/** Inteiro não negativo por extenso ("zero" para 0). */
export const inteiroPorExtenso = (valor) => {
    let numero = Math.floor(Math.abs(Number(valor) || 0));
    if (numero === 0) return 'zero';

    const grupos = [];
    while (numero > 0) {
        grupos.push(numero % 1000);
        numero = Math.floor(numero / 1000);
    }

    const partes = [];
    grupos.forEach((grupo, indice) => {
        if (!grupo) return;
        const [singular, plural] = ESCALAS[indice] ?? ['', ''];
        // "mil" e não "um mil"
        const texto = indice === 1 && grupo === 1 ? '' : ate999(grupo);
        const escala = grupo === 1 ? singular : plural;
        partes.unshift([texto, escala].filter(Boolean).join(' '));
    });

    // "e" antes do último grupo quando ele é < 100 ou centena redonda
    // (ex.: "mil e duzentos", "dois mil e cinco"; mas "mil duzentos e cinquenta").
    if (partes.length === 1) return partes[0];
    const ultimoGrupo = grupos.find((grupo) => grupo > 0);
    const usaE = ultimoGrupo < 100 || ultimoGrupo % 100 === 0;
    const ultimo = partes.pop();
    return `${partes.join(' ')}${usaE ? ' e ' : ' '}${ultimo}`;
};

/**
 * Valor em reais por extenso.
 *   valorPorExtenso(1250.5) => "mil duzentos e cinquenta reais e cinquenta centavos"
 */
export const valorPorExtenso = (valor) => {
    const total = Math.round(Math.abs(Number(valor) || 0) * 100);
    const reais = Math.floor(total / 100);
    const centavos = total % 100;

    if (reais === 0 && centavos === 0) return 'zero real';

    const partes = [];
    if (reais > 0) {
        // "um milhão de reais", "dois milhões de reais"
        const de = reais % 1000000 === 0 ? ' de' : '';
        partes.push(`${inteiroPorExtenso(reais)}${de} ${reais === 1 ? 'real' : 'reais'}`);
    }
    if (centavos > 0) partes.push(`${inteiroPorExtenso(centavos)} ${centavos === 1 ? 'centavo' : 'centavos'}`);

    return partes.join(' e ');
};
