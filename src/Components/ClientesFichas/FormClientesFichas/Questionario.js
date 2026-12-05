import React from 'react';
import { useFormikContext } from 'formik';
import { Row, Col, Form } from 'react-bootstrap';
import { CONSTRUTOR_FICHA_ENDPOINTS } from '../../ConstrutorFicha/Routes/index.js';
import { CONSTRUTOR_FICHA_ITEM_ENDPOINTS } from '../../ConstrutorFichaItem/Routes/index.js';
import { useRecord, estilosCrud } from '../../Crud/index.js';
import useFetch from '../../../Hooks/useFetch.js';
import { UserContex } from '../../../Context/UserContex.js';
import { getList } from '../../../functions/apiData.js';
import Load from '../../Utils/Load/index.js';

const splitOptions = (options) => String(options ?? '')
    .split(String(options ?? '').includes(';') ? ';' : ',')
    .map((option) => option.trim())
    .filter(Boolean);

/**
 * Uma pergunta da ficha. As respostas ficam em values.respostas[item.name]
 * (acessadas por chave, pois o nome do item pode conter pontos ou espaços).
 */
const Pergunta = ({ item }) => {
    const { values, setFieldValue } = useFormikContext();
    const respostas = values.respostas || {};
    const value = respostas[item.name] ?? item.default_value ?? '';
    const setValue = (newValue) => setFieldValue('respostas', { ...respostas, [item.name]: newValue });
    const id = `pergunta-${item.id}`;
    const options = splitOptions(item.options);

    let control;
    switch (item.type) {
        case 'select':
            control = (
                <Form.Select size="sm" id={id} value={value} onChange={({ target }) => setValue(target.value)}>
                    <option value="">Selecione...</option>
                    {options.map((option) => <option key={option} value={option}>{option}</option>)}
                </Form.Select>
            );
            break;
        case 'radio':
            control = (
                <div>
                    {options.map((option) => (
                        <Form.Check
                            key={option}
                            inline
                            type="radio"
                            id={`${id}-${option}`}
                            name={id}
                            label={option}
                            checked={value === option}
                            onChange={() => setValue(option)}
                        />
                    ))}
                </div>
            );
            break;
        case 'checkbox':
            if (options.length > 0) {
                // múltipla escolha: respostas separadas por ";"
                const selecionadas = splitOptions(value);
                control = (
                    <div>
                        {options.map((option) => (
                            <Form.Check
                                key={option}
                                inline
                                type="checkbox"
                                id={`${id}-${option}`}
                                label={option}
                                checked={selecionadas.includes(option)}
                                onChange={({ target }) => setValue(
                                    (target.checked ? [...selecionadas, option] : selecionadas.filter((sel) => sel !== option)).join(';')
                                )}
                            />
                        ))}
                    </div>
                );
            } else {
                control = (
                    <Form.Check type="switch" id={id} label={value === 'Sim' ? 'Sim' : 'Não'} checked={value === 'Sim'} onChange={({ target }) => setValue(target.checked ? 'Sim' : 'Não')} />
                );
            }
            break;
        case 'textarea':
            control = <Form.Control as="textarea" rows={3} size="sm" id={id} value={value} onChange={({ target }) => setValue(target.value)} />;
            break;
        default:
            control = (
                <Form.Control
                    type={['number', 'date'].includes(item.type) ? item.type : 'text'}
                    size="sm"
                    id={id}
                    value={value}
                    onChange={({ target }) => setValue(target.value)}
                />
            );
    }

    return (
        <Col xs={12} md={['textarea', 'radio', 'checkbox'].includes(item.type) ? 12 : 6} className="mb-3">
            <Form.Label htmlFor={id} className="mb-1">{item.label}</Form.Label>
            {control}
        </Col>
    );
};

/** Perguntas de um grupo, ordenadas por linha/coluna. */
const GrupoPerguntas = ({ grupo }) => {
    const { getToken } = React.useContext(UserContex);
    const { request, loading } = useFetch();
    const [itens, setItens] = React.useState([]);

    React.useEffect(() => {
        let active = true;
        const load = async () => {
            const { url, options } = CONSTRUTOR_FICHA_ITEM_ENDPOINTS.all(
                { formulario_grupo_id: grupo.id, ordem: 'nr_linha-asc,nr_coluna-asc,id-asc' },
                getToken()
            );
            const { json } = await request(url, options);
            if (active) setItens(getList(json));
        };
        load();
        return () => { active = false; };
        // eslint-disable-next-line react-hooks/exhaustive-deps
    }, [grupo.id]);

    return (
        <>
            <div className={estilosCrud.formSection}>{grupo.name}</div>
            {loading ? <Load /> : (
                <Row>
                    {itens.length === 0 && <Col className="text-muted mb-3">Este grupo não possui perguntas.</Col>}
                    {itens.map((item) => <Pergunta key={item.id} item={item} />)}
                </Row>
            )}
        </>
    );
};

/** Questionário da ficha escolhida (grupos -> perguntas). */
const Questionario = ({ formularioId }) => {
    const { record: formulario, loading } = useRecord(CONSTRUTOR_FICHA_ENDPOINTS.one, formularioId);

    if (!(Number(formularioId) > 0)) {
        return <p className="text-muted">Escolha a ficha para exibir as perguntas.</p>;
    }

    if (loading) return <Load />;

    const grupos = [...(formulario?.grupo ?? [])].sort((a, b) => Number(a.nr_ordem) - Number(b.nr_ordem));

    if (grupos.length === 0) return <p className="text-muted">Esta ficha ainda não possui grupos de perguntas.</p>;

    return grupos.map((grupo) => <GrupoPerguntas key={grupo.id} grupo={grupo} />);
};

export default Questionario;
