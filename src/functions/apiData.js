/**
 * Helpers para ler as respostas da API (clinica_estetica_api).
 *
 * A API possui dois formatos convivendo:
 *  - legado:  { mensagem: <registro|lista>, class: 'sucess' }
 *  - V1:      { success: true, data: <registro> }
 *             { success: true, data: { data: <paginator Laravel> } }  (listagens)
 */

/**
 * Retorna o registro único de uma resposta (show/info/store).
 */
export const getRecord = (json) => {
    if (!json) return null;

    if (json.mensagem && typeof json.mensagem === 'object') {
        return Array.isArray(json.mensagem) ? (json.mensagem[0] ?? null) : json.mensagem;
    }

    if (json.data && typeof json.data === 'object' && !Array.isArray(json.data)) {
        return json.data;
    }

    return json;
};

/**
 * Retorna o array de registros de uma listagem, independente do formato
 * (paginada ou não, legado ou V1).
 */
export const getList = (json) => {
    let data = json;

    for (let i = 0; i < 4 && data && !Array.isArray(data); i++) {
        if (data.mensagem !== undefined) {
            data = data.mensagem;
        } else if (data.registro !== undefined) {
            data = data.registro;
        } else if (data.data !== undefined) {
            data = data.data;
        } else {
            break;
        }
    }

    return Array.isArray(data) ? data : [];
};

/**
 * Retorna o objeto paginador do Laravel (current_page, last_page, next_page_url...),
 * ou null caso a resposta não seja paginada.
 */
export const getPaginator = (json) => {
    let data = json;

    for (let i = 0; i < 4 && data && typeof data === 'object'; i++) {
        if (data.current_page !== undefined && data.last_page !== undefined) {
            return data;
        }
        data = data.data ?? data.mensagem;
    }

    return null;
};

/**
 * Converte uma lista em opções para selects: [{ label, value }].
 */
export const toOptions = (list, {
    labelKey = 'name',
    valueKey = 'id',
    placeholder = 'Selecione...',
    getLabel,
} = {}) => {
    const options = (Array.isArray(list) ? list : []).map((item) => ({
        label: getLabel ? getLabel(item) : item?.[labelKey],
        value: item?.[valueKey],
        props: {},
    }));

    if (placeholder !== null) {
        options.unshift({ label: placeholder, value: '', props: {} });
    }

    return options;
};

/**
 * Converte o valor yes/no da API em texto.
 */
export const yesNo = (value) => (value === 'yes' ? 'Sim' : value === 'no' ? 'Não' : '-');

export const YES_NO_OPTIONS = [
    { label: 'Selecione...', value: '', props: {} },
    { label: 'Sim', value: 'yes', props: {} },
    { label: 'Não', value: 'no', props: {} },
];
