import React from 'react';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faPen, faBan, faCheck, faFileInvoiceDollar, faFileMedical } from '@fortawesome/free-solid-svg-icons';
import Modal from '../Utils/Modal/index.js';
import { StatusBadge } from '../Crud/index.js';
import Details from '../Consulta/Visualizar/details.js';
import { statusAtendimentoLabel, tipoAtendimentoLabel, isAtendimentoEncerrado } from '../Consulta/constants.js';
import { parseISODate, formatDayLong, minutesToTime } from './dateUtils.js';
import estilos from './Agenda.module.css';

/** Resumo do atendimento clicado no calendário, com as ações disponíveis. */
const EventModal = ({ event, canEdit, onClose, onEdit, onCancel, onFinish, onCharge, onCertificate }) => {
    const encerrado = isAtendimentoEncerrado(event.status);
    const finalizado = event.status === 'finalizado';
    const buttons = canEdit ? [
        event.status !== 'cancelado' && onCertificate && { label: 'Atestado', icon: <FontAwesomeIcon icon={faFileMedical} />, acao: () => onCertificate(event), propsAcoes: { variant: 'outline-secondary', size: 'sm' } },
        !encerrado && { label: 'Cancelar atendimento', icon: <FontAwesomeIcon icon={faBan} />, acao: () => onCancel(event), propsAcoes: { variant: 'outline-danger', size: 'sm' } },
        !encerrado && { label: 'Editar', icon: <FontAwesomeIcon icon={faPen} />, acao: () => onEdit(event), propsAcoes: { variant: 'outline-primary', size: 'sm' } },
        !encerrado && onFinish && { label: 'Concluir atendimento', icon: <FontAwesomeIcon icon={faCheck} />, acao: () => onFinish(event), propsAcoes: { variant: 'success', size: 'sm' } },
        finalizado && onCharge && { label: 'Cobrança / receber', icon: <FontAwesomeIcon icon={faFileInvoiceDollar} />, acao: () => onCharge(event), propsAcoes: { variant: 'primary', size: 'sm' } },
    ].filter(Boolean) : [];

    return (
        <Modal show={true} size="lg" title={tipoAtendimentoLabel(event.tipo) || 'Atendimento'} showHide={onClose} noBtnConcluir={true} labelCanelar="Fechar" bottomButtons={buttons}>
            <div className={estilos.eventSummary}>
                <div className={estilos.eventWhen}>
                    <span className={estilos.eventDay}>{formatDayLong(parseISODate(event.date))}</span>
                    <span className={estilos.eventHours}>{minutesToTime(event.start)} – {minutesToTime(event.end)}</span>
                </div>
                <StatusBadge value={event.status} label={statusAtendimentoLabel(event.status)} />
            </div>
            <Details record={event.raw} />
        </Modal>
    );
};

export default EventModal;
