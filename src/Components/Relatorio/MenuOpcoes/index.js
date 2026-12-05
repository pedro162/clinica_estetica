import React from 'react';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import {
    faPen, faEye, faTrash, faBan, faHandHoldingUsd, faUndo, faExchangeAlt, faProjectDiagram, faList,
    faCalendarAlt, faHistory, faFolderOpen, faFileMedical, faPlus, faEnvelope, faCheck, faPlay,
    faChevronRight, faLayerGroup, faFileInvoiceDollar, faCommentDots,
} from '@fortawesome/free-solid-svg-icons';
import Modal from '../../Utils/Modal/index.js';
import estilos from './MenuOpcoes.module.css';

/** Ícone e tom de cada ação, a partir do texto do botão (padroniza o sistema inteiro). */
const ACTION_STYLES = [
    { match: /excluir|remover/i, icon: faTrash, tone: 'danger' },
    { match: /cancelar/i, icon: faBan, tone: 'danger' },
    { match: /estornar/i, icon: faUndo, tone: 'danger' },
    { match: /baixar|receber/i, icon: faHandHoldingUsd, tone: 'success' },
    { match: /finalizar|concluir/i, icon: faCheck, tone: 'success' },
    { match: /iniciar/i, icon: faPlay },
    { match: /editar|atualizar|alterar/i, icon: faPen },
    { match: /visualizar|detalhes|ver /i, icon: faEye },
    { match: /movimenta/i, icon: faExchangeAlt },
    { match: /origem/i, icon: faProjectDiagram },
    { match: /parcela|analítico|cobran|conta a receber/i, icon: faFileInvoiceDollar },
    { match: /agenda|calend/i, icon: faCalendarAlt },
    { match: /hist[óo]rico/i, icon: faHistory },
    { match: /nova ficha|novo atendimento|novo|nova/i, icon: faPlus },
    { match: /ficha/i, icon: faFolderOpen },
    { match: /prontu|atendimento/i, icon: faFileMedical },
    { match: /whats/i, icon: faCommentDots },
    { match: /e-?mail/i, icon: faEnvelope },
    { match: /grupo|ite(m|ns)/i, icon: faLayerGroup },
];

const styleFor = (label) => ACTION_STYLES.find(({ match }) => match.test(String(label))) || { icon: faList };

/**
 * Menu de ações de uma linha da listagem (aberto ao clicar no registro).
 * opcoes: [{ label, acao, icon? }]
 */
const MenuOpcoes = ({ opcoes, showModal, setShowModal }) => {
    const items = Array.isArray(opcoes) ? opcoes.filter(Boolean) : [];

    return (
        <Modal noBtnConcluir={true} title="O que deseja fazer?" dialogClassName="sb-modal-menu" labelCanelar="Fechar" show={showModal} showHide={setShowModal} centered>
            <div className={estilos.list}>
                {items.map(({ acao, label, icon }, index) => {
                    const style = styleFor(label);
                    return (
                        <button
                            type="button"
                            key={`option-${index}-${label}`}
                            className={`${estilos.item} ${style.tone ? estilos[style.tone] : ''}`}
                            onClick={() => { setShowModal(false); acao && acao(); }}
                        >
                            <span className={estilos.icon}><FontAwesomeIcon icon={icon || style.icon} fixedWidth /></span>
                            <span className={estilos.label}>{label}</span>
                            <FontAwesomeIcon icon={faChevronRight} className={estilos.chevron} />
                        </button>
                    );
                })}
            </div>
        </Modal>
    );
};

export default MenuOpcoes;
