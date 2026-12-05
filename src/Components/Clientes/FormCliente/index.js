import React, { forwardRef, useImperativeHandle } from 'react';
import { Formik } from 'formik';
import { Row } from 'react-bootstrap';
import { FormField, useCrudSubmit, useOptionsList, estilosCrud } from '../../Crud/index.js';
import { toOptions } from '../../../functions/apiData.js';
import { GRUPOS_ENDPOINTS } from '../../Grupos/Routes/index.js';
import { ESTADO_ENDPOINTS } from '../../Estado/Routes/index.js';
import { PAIS_ENDPOINTS } from '../../Pais/Routes/index.js';
import { SEXO_OPTIONS, onlyDigits, enderecoPrincipal, telefoneDoTipo } from '../constants.js';
import { CLIENTES_ENDPOINTS } from '../Routes/index.js';

const toInitialValues = (record) => {
    const endereco = enderecoPrincipal(record);

    return {
        name: record?.name ?? '',
        name_opcional: record?.name_opcional ?? '',
        documento: record?.documento ?? '',
        documento_complementar: record?.documento_complementar ?? '',
        nascimento_fundacao: record?.nascimento_fundacao ? String(record.nascimento_fundacao).slice(0, 10) : '',
        sexo: record?.sexo ?? '',
        grupo_id: record?.grupo?.[0]?.id ?? '',
        email: record?.email ?? '',
        celular: telefoneDoTipo(record, 'celular'),
        telefone: telefoneDoTipo(record, 'fixo'),
        cep: endereco?.cep ?? '',
        logradouro: endereco?.logradouro ?? '',
        numero: endereco?.numero ?? '',
        complemento: endereco?.complemento ?? '',
        bairro: endereco?.bairro ?? '',
        cidade: endereco?.cidade ?? '',
        estado_id: endereco?.estado ?? endereco?.estado_logradouro?.id ?? '',
        pais_id: endereco?.estado_logradouro?.pais?.id ?? endereco?.pais_id ?? '',
    };
};

const isBlank = (value) => String(value ?? '').trim() === '';
const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

/** Regras alinhadas com StorePersonRequest da API (+ endereço e celular obrigatórios no cadastro da clínica). */
const validate = (values) => {
    const errors = {};

    ['name', 'documento', 'grupo_id', 'sexo', 'celular', 'cep', 'logradouro', 'numero', 'bairro', 'cidade', 'estado_id', 'pais_id'].forEach((field) => {
        if (isBlank(values[field])) errors[field] = 'Obrigatório';
    });

    const documento = onlyDigits(values.documento);
    if (!errors.documento && documento.length !== 11 && documento.length !== 14) {
        errors.documento = 'Informe um CPF (11 dígitos) ou CNPJ (14 dígitos)';
    }

    if (!isBlank(values.email) && !EMAIL_REGEX.test(values.email.trim())) errors.email = 'E-mail inválido';

    if (values.nascimento_fundacao && values.nascimento_fundacao > new Date().toISOString().slice(0, 10)) {
        errors.nascimento_fundacao = 'Não pode ser uma data futura';
    }

    const cep = onlyDigits(values.cep);
    if (!errors.cep && cep.length !== 8) errors.cep = 'O CEP deve ter 8 dígitos';

    return errors;
};

/** Campos opcionais vazios são omitidos: a API valida tipo/tamanho de tudo que é enviado. */
const compact = (obj) => Object.fromEntries(Object.entries(obj).filter(([, value]) => !isBlank(value)));

const toPayload = (values) => {
    const documento = onlyDigits(values.documento);

    const contatos = [
        !isBlank(values.celular) && { tipo: 'celular', numero: values.celular.trim(), importancia: 'principal' },
        !isBlank(values.telefone) && { tipo: 'fixo', numero: values.telefone.trim(), importancia: 'secundario' },
    ].filter(Boolean);

    return {
        ...compact({
            name: values.name.trim(),
            name_opcional: values.name_opcional,
            documento_complementar: values.documento_complementar,
            nascimento_fundacao: values.nascimento_fundacao,
            sexo: values.sexo,
        }),
        documento,
        tipo: documento.length === 14 ? 'juridica' : 'fisica',
        email: isBlank(values.email) ? null : values.email.trim(),
        grupo_id: values.grupo_id,
        active: 'yes',
        endereco: compact({
            cep: onlyDigits(values.cep),
            logradouro: values.logradouro,
            numero: String(values.numero),
            complemento: values.complemento,
            bairro: values.bairro,
            cidade: values.cidade,
            estado_id: values.estado_id,
            pais_id: values.pais_id,
        }),
        contatos,
    };
};

const FormCliente = forwardRef(({ id, record, setCarregando, onSuccess }, ref) => {
    const formikRef = React.useRef();
    const grupos = useOptionsList(GRUPOS_ENDPOINTS.all);
    const estados = useOptionsList(ESTADO_ENDPOINTS.all);
    const paises = useOptionsList(PAIS_ENDPOINTS.all);
    const { submit } = useCrudSubmit({
        save: CLIENTES_ENDPOINTS.save,
        update: CLIENTES_ENDPOINTS.update,
        id,
        setCarregando,
        onSuccess,
    });

    useImperativeHandle(ref, () => ({
        submitForm: () => formikRef.current && formikRef.current.handleSubmit(),
    }));

    return (
        <Formik
            innerRef={formikRef}
            initialValues={toInitialValues(record)}
            enableReinitialize={true}
            validate={validate}
            onSubmit={(values) => submit(toPayload(values))}
        >
            {({ handleSubmit }) => (
                <form onSubmit={handleSubmit} id="FormCliente" noValidate>
                    <div className={estilosCrud.formSection}>Dados pessoais</div>
                    <Row>
                        <FormField name="name" label="Nome" required autoFocus maxLength={255} />
                        <FormField name="name_opcional" label="Sobrenome / nome social" maxLength={255} />
                        <FormField name="documento" label="CPF / CNPJ" type="cpfcnpj" required md={3} />
                        <FormField name="documento_complementar" label="RG" maxLength={255} md={3} />
                        <FormField name="nascimento_fundacao" label="Nascimento" type="date" md={3} />
                        <FormField name="sexo" label="Sexo" type="select" required options={SEXO_OPTIONS} md={3} />
                        <FormField
                            name="grupo_id"
                            label="Grupo"
                            type="select"
                            required
                            options={toOptions(grupos.list)}
                            disabled={grupos.loading}
                        />
                    </Row>

                    <div className={estilosCrud.formSection}>Contato</div>
                    <Row>
                        <FormField name="celular" label="Celular" type="phone" required md={4} />
                        <FormField name="telefone" label="Telefone fixo" type="phone" md={4} />
                        <FormField name="email" label="E-mail" type="email" md={4} />
                    </Row>

                    <div className={estilosCrud.formSection}>Endereço</div>
                    <Row>
                        <FormField name="cep" label="CEP" type="cep" required md={3} />
                        <FormField name="logradouro" label="Logradouro" required maxLength={255} md={7} />
                        <FormField name="numero" label="Número" required maxLength={20} md={2} />
                        <FormField name="complemento" label="Complemento / ponto de referência" maxLength={255} />
                        <FormField name="bairro" label="Bairro" required maxLength={255} />
                        <FormField name="cidade" label="Cidade" required maxLength={255} md={4} />
                        <FormField
                            name="estado_id"
                            label="Estado"
                            type="select"
                            required
                            md={4}
                            options={toOptions(estados.list, { getLabel: (estado) => `${estado.nmEStado} (${estado.sigla})` })}
                            disabled={estados.loading}
                        />
                        <FormField
                            name="pais_id"
                            label="País"
                            type="select"
                            required
                            md={4}
                            options={toOptions(paises.list, { labelKey: 'nmPais' })}
                            disabled={paises.loading}
                        />
                    </Row>
                </form>
            )}
        </Formik>
    );
});

export default FormCliente;
