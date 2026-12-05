import React from 'react';
import 'bootstrap/dist/css/bootstrap.min.css';
import './App.css';
import {
  Home, NotFound, Login, ProtectedRoute, Clientes, Grupos, ContasReceber, Caixa, Filial, Parametro, Pais, Estado, Cidade, Agenda,
  CategoriaEvento, Especialidade, Profissionais, DiasExpedienteProfissional, Consulta, ConstrutorFicha, ConstrutorFichaGrupo, ConstrutorFichaItem, Servico,
  OrdemServico, ClientesFichas, MovimentacoesFinanceiras, PainelHome, CadastrarExternoSimples, SendMessageWhatsApp, SendEmail,
  Configuracoes, ContasReceberItem, FormaPagamento, PlanoPagamento, OperadorFinanceiro, CartaoCreditoBandeira, Vendedor,
  OSMotivoCancelamento
} from './View/index.js'
import { Router, Route, Switch } from 'react-router'
import { history } from './history.js'
import { UserStorange } from './Context/UserContex.js'
import Header from './Components/Header/index.js'
import { Container } from 'react-bootstrap';

/**
 * Rotas protegidas da aplicação.
 * Todas são "exact" para evitar que uma rota mais genérica
 * (ex.: /configuracoes/construtor/ficha) capture as mais específicas
 * (ex.: /configuracoes/construtor/ficha/grupo).
 */
const PROTECTED_ROUTES = [
  { path: '/', component: PainelHome },
  { path: '/home/painel', component: PainelHome },

  // Agenda
  { path: '/agenda/painel', component: Agenda },
  { path: '/agenda/calendario', component: Home },
  { path: '/categoria/eventos/painel', component: CategoriaEvento },

  // Profissionais
  { path: '/especialidades/painel', component: Especialidade },
  { path: '/profissionais/painel', component: Profissionais },
  { path: '/profissionais/dias-expediente', component: DiasExpedienteProfissional },

  // Clientes
  { path: '/clientes/painel', component: Clientes },
  { path: '/grupos/painel', component: Grupos },
  { path: '/consulta/index', component: Consulta },
  { path: '/consulta/criar', component: CadastrarExternoSimples },
  { path: '/fichas/index', component: ClientesFichas },

  // Financeiro
  { path: '/financeiro/contas_receber', component: ContasReceber },
  { path: '/financeiro/contas_receber/item', component: ContasReceberItem },
  { path: '/financeiro/movimentacoes/painel', component: MovimentacoesFinanceiras },
  { path: '/financeiro/caixa', component: Caixa },
  { path: '/financeiro/formas-pagamento', component: FormaPagamento },
  { path: '/financeiro/planos-pagamento', component: PlanoPagamento },
  { path: '/financeiro/operadores-financeiros', component: OperadorFinanceiro },
  { path: '/financeiro/bandeiras-cartoes', component: CartaoCreditoBandeira },

  // Serviços
  { path: '/servico/painel', component: Servico },
  { path: '/ordem/servico/painel', component: OrdemServico },
  { path: '/vendedores/painel', component: Vendedor },

  // Configurações
  { path: '/configuracoes/filial', component: Filial },
  { path: '/configuracoes/sistema', component: Configuracoes },
  { path: '/configuracoes/parametros', component: Parametro },
  { path: '/configuracoes/pais', component: Pais },
  { path: '/configuracoes/estado', component: Estado },
  { path: '/configuracoes/cidade', component: Cidade },
  { path: '/configuracoes/construtor/ficha', component: ConstrutorFicha },
  { path: '/configuracoes/construtor/ficha/grupo', component: ConstrutorFichaGrupo },
  { path: '/configuracoes/construtor/ficha/item', component: ConstrutorFichaItem },
  { path: '/configuracoes/os-motivos-cancelamento', component: OSMotivoCancelamento },

  // Notificações
  { path: '/nofiticacoes/email/:id', component: SendEmail },
  { path: '/nofiticacoes/whatsapp/:id', component: SendMessageWhatsApp },
];

function App() {

  return (
    <div className="px-2">
      <Router history={history}>
        <UserStorange>
          <Header />
          <Container fluid className={'container_mobile'} >
            <main className={"main_class"}>
              <Switch>
                <Route path="/usuario/login" component={Login} />

                {PROTECTED_ROUTES.map(({ path, component }) => (
                  <ProtectedRoute key={path} exact path={path} component={component} />
                ))}

                <ProtectedRoute path="*" component={NotFound} />
              </Switch>
            </main>
          </Container>
        </UserStorange>
      </Router>
    </div>
  );
}

export default App;
