import React from 'react';
import { Route, Redirect } from 'react-router';
import { UserContex } from '../../Context/UserContex.js';

/**
 * Rota que exige usuário autenticado.
 * Usa <Redirect> em vez de history.push durante o render
 * (efeito colateral no render gerava avisos e navegações duplicadas).
 */
const ProtectedRoute = (props) => {
    const { isAuthenticated } = React.useContext(UserContex)

    if (isAuthenticated() === true) {
        return <Route {...props} />
    }

    return <Redirect to="/usuario/login" />
}

export default ProtectedRoute;
