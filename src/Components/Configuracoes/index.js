import React from 'react';
import { Link } from 'react-router-dom';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import {
    faUserTie, faToggleOn, faBuilding, faClipboardList, faLayerGroup, faAward, faCashRegister, faCreditCard,
    faCalendarCheck, faUniversity, faIdCard, faGlobeAmericas, faMap, faCity, faBan, faChevronRight,
} from '@fortawesome/free-solid-svg-icons';
import Breadcrumbs from '../Helper/Breadcrumbs.js';
import estilos from './Configuracoes.module.css';

const SECTIONS = [
    {
        title: 'Clínica',
        description: 'Unidades, equipe e modelos usados no atendimento.',
        items: [
            { label: 'Filiais', description: 'Unidades da clínica', to: '/configuracoes/filial', icon: faBuilding },
            { label: 'Vendedores', description: 'Equipe comercial e acessos', to: '/vendedores/painel', icon: faUserTie },
            { label: 'Especialidades', description: 'Áreas de atuação dos profissionais', to: '/especialidades/painel', icon: faAward },
            { label: 'Templates de fichas', description: 'Modelos de anamnese e avaliação', to: '/configuracoes/construtor/ficha', icon: faClipboardList },
            { label: 'Grupos de clientes', description: 'Segmentação de clientes', to: '/grupos/painel', icon: faLayerGroup },
            { label: 'Parâmetros', description: 'Regras e limites do sistema', to: '/configuracoes/parametros', icon: faToggleOn },
        ],
    },
    {
        title: 'Financeiro',
        description: 'Como a clínica recebe e controla os valores.',
        items: [
            { label: 'Caixas', description: 'Caixas e contas bancárias', to: '/financeiro/caixa', icon: faCashRegister },
            { label: 'Formas de pagamento', description: 'Dinheiro, cartão, PIX...', to: '/financeiro/formas-pagamento', icon: faCreditCard },
            { label: 'Planos de pagamento', description: 'Parcelamentos e prazos', to: '/financeiro/planos-pagamento', icon: faCalendarCheck },
            { label: 'Operadores financeiros', description: 'Adquirentes e bancos', to: '/financeiro/operadores-financeiros', icon: faUniversity },
            { label: 'Bandeiras de cartão', description: 'Visa, Mastercard...', to: '/financeiro/bandeiras-cartoes', icon: faIdCard },
        ],
    },
    {
        title: 'Cadastros auxiliares',
        description: 'Tabelas de apoio usadas nos formulários.',
        items: [
            { label: 'Motivos de cancelamento', description: 'Usados nas ordens de serviço', to: '/configuracoes/os-motivos-cancelamento', icon: faBan },
            { label: 'Países', description: 'Tabela de países', to: '/configuracoes/pais', icon: faGlobeAmericas },
            { label: 'Estados', description: 'Tabela de estados', to: '/configuracoes/estado', icon: faMap },
            { label: 'Cidades', description: 'Tabela de cidades', to: '/configuracoes/cidade', icon: faCity },
        ],
    },
];

/** Central de configurações: atalhos para os cadastros do sistema. */
const Configuracoes = () => (
    <>
        <div className="sb-page-header">
            <div>
                <Breadcrumbs items={[{ props: {}, label: <Link to="/home/painel">Início</Link> }, { props: { active: true }, label: 'Configurações' }]} />
                <h1 className="sb-page-title">Configurações</h1>
            </div>
        </div>

        {SECTIONS.map((section) => (
            <section key={section.title} className={estilos.section}>
                <h2 className={estilos.sectionTitle}>{section.title}</h2>
                <p className={estilos.sectionDescription}>{section.description}</p>
                <div className={estilos.grid}>
                    {section.items.map((item) => (
                        <Link key={item.to} to={item.to} className={estilos.tile}>
                            <span className={estilos.icon}><FontAwesomeIcon icon={item.icon} /></span>
                            <span className={estilos.text}>
                                <span className={estilos.label}>{item.label}</span>
                                <span className={estilos.description}>{item.description}</span>
                            </span>
                            <FontAwesomeIcon icon={faChevronRight} className={estilos.chevron} />
                        </Link>
                    ))}
                </div>
            </section>
        ))}
    </>
);

export default Configuracoes;
