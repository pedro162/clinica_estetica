import React from 'react';
import { Link } from 'react-router-dom';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import {
    faCalendarAlt, faUser, faCashRegister, faHandHoldingUsd, faNotesMedical, faFolderOpen, faExchangeAlt,
    faFileAlt, faUserMd, faSpa, faCog, faPlus, faFileInvoiceDollar,
} from '@fortawesome/free-solid-svg-icons';
import { UserContex } from '../../Context/UserContex.js';
import estilos from './MenuBotoes.module.css';

const INTERNAL_SHORTCUTS = [
    { label: 'Agenda', icon: faCalendarAlt, url: '/agenda/calendario' },
    { label: 'Atendimentos', icon: faNotesMedical, url: '/consulta/index' },
    { label: 'Clientes', icon: faUser, url: '/clientes/painel' },
    { label: 'Fichas', icon: faFolderOpen, url: '/fichas/index' },
    { label: 'Ordens de serviço', icon: faFileAlt, url: '/ordem/servico/painel' },
    { label: 'Serviços', icon: faSpa, url: '/servico/painel' },
    { label: 'Contas a receber', icon: faHandHoldingUsd, url: '/financeiro/contas_receber' },
    { label: 'Contas a pagar', icon: faFileInvoiceDollar, url: '/financeiro/contas_pagar' },
    { label: 'Caixas', icon: faCashRegister, url: '/financeiro/caixa' },
    { label: 'Movimentações', icon: faExchangeAlt, url: '/financeiro/movimentacoes/painel' },
    { label: 'Profissionais', icon: faUserMd, url: '/profissionais/painel' },
    { label: 'Configurações', icon: faCog, url: '/configuracoes/sistema' },
];

const EXTERNAL_SHORTCUTS = [
    { label: 'Agendar', icon: faPlus, url: '/consulta/criar' },
    { label: 'Agenda', icon: faCalendarAlt, url: '/agenda/calendario' },
    { label: 'Atendimentos', icon: faNotesMedical, url: '/consulta/index' },
    { label: 'Fichas', icon: faFolderOpen, url: '/fichas/index' },
];

const saudacao = () => {
    const hora = new Date().getHours();
    if (hora < 12) return 'Bom dia';
    if (hora < 18) return 'Boa tarde';
    return 'Boa noite';
};

/** Tela inicial no celular: saudação + atalhos. */
const MenuBotoes = () => {
    const { dataUser } = React.useContext(UserContex);
    const shortcuts = dataUser?.type === 'external' ? EXTERNAL_SHORTCUTS : INTERNAL_SHORTCUTS;
    const firstName = String(dataUser?.name || '').trim().split(/\s+/)[0];
    const hoje = new Date().toLocaleDateString('pt-BR', { weekday: 'long', day: 'numeric', month: 'long' });

    return (
        <div className={estilos.container}>
            <div className={estilos.hero}>
                <span className={estilos.date}>{hoje}</span>
                <h1 className={estilos.greeting}>{saudacao()}{firstName ? `, ${firstName}` : ''}</h1>
                <p className={estilos.subtitle}>O que vamos fazer hoje?</p>
            </div>

            <div className={estilos.grid}>
                {shortcuts.map(({ label, icon, url }) => (
                    <Link key={label} to={url} className={estilos.tile}>
                        <span className={estilos.tileIcon}><FontAwesomeIcon icon={icon} /></span>
                        <span className={estilos.tileLabel}>{label}</span>
                    </Link>
                ))}
            </div>
        </div>
    );
};

export default MenuBotoes;
