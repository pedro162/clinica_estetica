import React from 'react';
import { Formik } from 'formik';
import { Form, Button, InputGroup, Alert } from 'react-bootstrap';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faEnvelope, faLock, faEye, faEyeSlash, faArrowRight } from '@fortawesome/free-solid-svg-icons';
import estilos from './FormLogin.module.css';

const validate = (values) => {
    const errors = {};
    if (!values.user) errors.user = 'Informe seu e-mail';
    if (!values.password) errors.password = 'Informe sua senha';
    return errors;
};

/** Formulário de acesso. `logar(usuario, senha)` vem do contexto do usuário. */
const FormLogin = ({ logar, loading, error }) => {
    const [showPassword, setShowPassword] = React.useState(false);

    return (
        <>
            {error && <Alert variant="danger" className="py-2">{error}</Alert>}

            <Formik initialValues={{ user: '', password: '' }} validate={validate} onSubmit={(values) => logar(values.user, values.password)}>
                {({ values, errors, touched, handleChange, handleBlur, handleSubmit }) => (
                    <Form noValidate onSubmit={handleSubmit}>
                        <Form.Group className="mb-3" controlId="login-user">
                            <Form.Label>E-mail</Form.Label>
                            <InputGroup className={estilos.group} hasValidation>
                                <InputGroup.Text className={estilos.addon}><FontAwesomeIcon icon={faEnvelope} /></InputGroup.Text>
                                <Form.Control
                                    type="email"
                                    name="user"
                                    autoComplete="username"
                                    placeholder="voce@exemplo.com"
                                    value={values.user}
                                    onChange={handleChange}
                                    onBlur={handleBlur}
                                    isInvalid={touched.user && Boolean(errors.user)}
                                    className={estilos.input}
                                    autoFocus
                                />
                                <Form.Control.Feedback type="invalid">{errors.user}</Form.Control.Feedback>
                            </InputGroup>
                        </Form.Group>

                        <Form.Group className="mb-4" controlId="login-password">
                            <Form.Label>Senha</Form.Label>
                            <InputGroup className={estilos.group} hasValidation>
                                <InputGroup.Text className={estilos.addon}><FontAwesomeIcon icon={faLock} /></InputGroup.Text>
                                <Form.Control
                                    type={showPassword ? 'text' : 'password'}
                                    name="password"
                                    autoComplete="current-password"
                                    placeholder="Sua senha"
                                    value={values.password}
                                    onChange={handleChange}
                                    onBlur={handleBlur}
                                    isInvalid={touched.password && Boolean(errors.password)}
                                    className={estilos.input}
                                />
                                <Button
                                    variant="link"
                                    className={estilos.toggle}
                                    onClick={() => setShowPassword((value) => !value)}
                                    aria-label={showPassword ? 'Ocultar senha' : 'Mostrar senha'}
                                >
                                    <FontAwesomeIcon icon={showPassword ? faEyeSlash : faEye} />
                                </Button>
                                <Form.Control.Feedback type="invalid">{errors.password}</Form.Control.Feedback>
                            </InputGroup>
                        </Form.Group>

                        <Button type="submit" variant="primary" className={`w-100 ${estilos.submit}`} disabled={loading}>
                            {loading ? 'Entrando...' : <>Entrar <FontAwesomeIcon icon={faArrowRight} /></>}
                        </Button>
                    </Form>
                )}
            </Formik>
        </>
    );
};

export default FormLogin;
