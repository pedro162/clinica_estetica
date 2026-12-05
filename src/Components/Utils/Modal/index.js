import React from 'react';
import { Modal as ModalBootstrap, Button } from 'react-bootstrap';

const Modal = ({
	children,
	title,
	labelConcluir,
	labelCanelar,
	dialogClassName,
	show,
	showHide,
	handleConcluir,
	propsConcluir,
	classNameConcluir = 'botao_success btn btn-sm',
	noBtnCancelar,
	noBtnConcluir,
	bottomButtons,
	// Props legadas/sem efeito: removidas para não vazarem para o DOM
	noBtnExcluir,
	noBtnFinalizar,
	size,
	...props
}) => {

	const handleClose = () => showHide && showHide(false);
	const handleAcaoConcluir = () => handleConcluir && handleConcluir();

	// Algumas telas passavam o setter (função) em `show`; tratamos como "visível".
	const isVisible = typeof show === 'function' ? true : Boolean(show);

	// Bootstrap só aceita sm | lg | xl
	const modalSize = ['sm', 'lg', 'xl'].includes(size) ? size : undefined;

	return (
		<ModalBootstrap
			show={isVisible}
			onHide={handleClose}
			backdrop="static"
			keyboard={false}
			size={modalSize}
			dialogClassName={dialogClassName ? dialogClassName : ""}
			{...props}
		>
			<ModalBootstrap.Header className="header_modal" closeButton>
				<ModalBootstrap.Title className="label_title_modal" >{title}</ModalBootstrap.Title>
			</ModalBootstrap.Header>
			<ModalBootstrap.Body>
				{children}
			</ModalBootstrap.Body>
			<ModalBootstrap.Footer>
				{noBtnCancelar !== true && (
					<Button variant="outline-secondary" className="btn btn-sm" onClick={handleClose}>
						{labelCanelar ? labelCanelar : 'Cancelar'}
					</Button>
				)}

				{Array.isArray(bottomButtons) && bottomButtons.map((item, index) => {
					const { acao, label, propsAcoes, icon } = item;
					if (!label && !icon) return null;

					return (
						<Button key={index} onClick={acao} {...propsAcoes} >{icon ? icon : ''} {label ? label : ''}</Button>
					)
				})}

				{noBtnConcluir !== true && (
					<Button variant="primary" {...propsConcluir} className={classNameConcluir} onClick={handleAcaoConcluir}>
						{labelConcluir ? labelConcluir : 'Concluir'}
					</Button>
				)}
			</ModalBootstrap.Footer>
		</ModalBootstrap>
	)
}

export default Modal;
