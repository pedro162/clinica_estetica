import React from 'react';
import FormLogin from '../FormLogin/index.js';
import ThemeSwitcher from '../../theme/ThemeSwitcher.js';
import Brand from '../Header/Brand.js';
import { BRAND } from '../../theme/brand.js';
import { UserContex } from '../../Context/UserContex.js';
import estilos from './Login.module.css';

const Login = () => {
    const { userLogin, error, loading } = React.useContext(UserContex);

    return (
        <div className={estilos.page}>
            <aside className={estilos.visual}>
                <div className={estilos.visualContent}>
                    <Brand variant="light" size="lg" showTagline />
                    <p className={estilos.quote}>Cuidado, beleza e organização em um só lugar.</p>
                </div>
            </aside>

            <main className={estilos.formSide}>
                <ThemeSwitcher compact className={estilos.themeSwitcher} />
                <div className={estilos.formBox}>
                    <div className={estilos.mobileBrand}><Brand size="lg" /></div>
                    <h1 className={estilos.title}>Boas-vindas</h1>
                    <p className={estilos.subtitle}>Acesse sua conta para continuar.</p>
                    <FormLogin logar={userLogin} loading={loading} error={error} />
                    <p className={estilos.footer}>© {new Date().getFullYear()} {BRAND.name}</p>
                </div>
            </main>
        </div>
    );
};

export default Login;
