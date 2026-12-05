import {
    faCalendarAlt, faCalendarDay, faListUl, faNotesMedical, faUsers, faUser, faFolderOpen, faLayerGroup,
    faSpa, faFileAlt, faUserMd, faAward, faClock, faWallet, faHandHoldingUsd, faReceipt, faExchangeAlt,
    faCashRegister, faCreditCard, faCalendarCheck, faUniversity, faIdCard, faCog, faSlidersH, faBuilding,
    faToggleOn, faClipboardList, faUserTie, faBan, faGlobeAmericas, faMap, faCity, faPlus, faFileInvoiceDollar, faMoneyCheckAlt, faFileMedical,
} from '@fortawesome/free-solid-svg-icons';

/**
 * Menu principal. Cada seção vira um dropdown no cabeçalho.
 * `divider: true` insere um separador antes do item.
 */
export const INTERNAL_MENU = [
    {
        title: 'Agenda',
        icon: faCalendarAlt,
        items: [
            { label: 'Calendário', to: '/agenda/calendario', icon: faCalendarDay },
            { label: 'Lista da agenda', to: '/agenda/painel', icon: faListUl },
            { label: 'Atendimentos', to: '/consulta/index', icon: faNotesMedical },
        ],
    },
    {
        title: 'Clientes',
        icon: faUsers,
        items: [
            { label: 'Clientes', to: '/clientes/painel', icon: faUser },
            { label: 'Fichas', to: '/fichas/index', icon: faFolderOpen },
            { label: 'Atestados', to: '/atestados/index', icon: faFileMedical },
            { label: 'Grupos', to: '/grupos/painel', icon: faLayerGroup },
        ],
    },
    {
        title: 'Serviços',
        icon: faSpa,
        items: [
            { label: 'Ordens de serviço', to: '/ordem/servico/painel', icon: faFileAlt },
            { label: 'Serviços', to: '/servico/painel', icon: faSpa },
        ],
    },
    {
        title: 'Profissionais',
        icon: faUserMd,
        items: [
            { label: 'Profissionais', to: '/profissionais/painel', icon: faUserMd },
            { label: 'Especialidades', to: '/especialidades/painel', icon: faAward },
            { label: 'Dias de expediente', to: '/profissionais/dias-expediente', icon: faClock },
        ],
    },
    {
        title: 'Financeiro',
        icon: faWallet,
        items: [
            { label: 'Contas a receber', to: '/financeiro/contas_receber', icon: faHandHoldingUsd },
            { label: 'Parcelas e baixas', to: '/financeiro/contas_receber/item', icon: faReceipt },
            { label: 'Contas a pagar', to: '/financeiro/contas_pagar', icon: faFileInvoiceDollar, divider: true },
            { label: 'Pagamentos', to: '/financeiro/contas_pagar/item', icon: faMoneyCheckAlt },
            { label: 'Movimentações', to: '/financeiro/movimentacoes/painel', icon: faExchangeAlt, divider: true },
            { label: 'Caixas', to: '/financeiro/caixa', icon: faCashRegister },
            { label: 'Formas de pagamento', to: '/financeiro/formas-pagamento', icon: faCreditCard, divider: true },
            { label: 'Planos de pagamento', to: '/financeiro/planos-pagamento', icon: faCalendarCheck },
            { label: 'Operadores financeiros', to: '/financeiro/operadores-financeiros', icon: faUniversity },
            { label: 'Bandeiras de cartão', to: '/financeiro/bandeiras-cartoes', icon: faIdCard },
        ],
    },
    {
        title: 'Configurações',
        icon: faCog,
        items: [
            { label: 'Painel de configurações', to: '/configuracoes/sistema', icon: faSlidersH },
            { label: 'Filiais', to: '/configuracoes/filial', icon: faBuilding },
            { label: 'Parâmetros', to: '/configuracoes/parametros', icon: faToggleOn },
            { label: 'Templates de fichas', to: '/configuracoes/construtor/ficha', icon: faClipboardList },
            { label: 'Vendedores', to: '/vendedores/painel', icon: faUserTie },
            { label: 'Motivos de cancelamento', to: '/configuracoes/os-motivos-cancelamento', icon: faBan },
            { label: 'Países', to: '/configuracoes/pais', icon: faGlobeAmericas, divider: true },
            { label: 'Estados', to: '/configuracoes/estado', icon: faMap },
            { label: 'Cidades', to: '/configuracoes/cidade', icon: faCity },
        ],
    },
];

/** Menu do cliente (usuário externo). */
export const EXTERNAL_MENU = [
    {
        title: 'Agenda',
        icon: faCalendarAlt,
        items: [
            { label: 'Agendar atendimento', to: '/consulta/criar', icon: faPlus },
            { label: 'Calendário', to: '/agenda/calendario', icon: faCalendarDay },
        ],
    },
    {
        title: 'Meu prontuário',
        icon: faNotesMedical,
        items: [
            { label: 'Atendimentos', to: '/consulta/index', icon: faNotesMedical },
            { label: 'Fichas', to: '/fichas/index', icon: faFolderOpen },
        ],
    },
];
