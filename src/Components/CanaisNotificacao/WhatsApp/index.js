import React from 'react';
import NotificationSender from '../NotificationSender.js';

/** Envio de mensagem de WhatsApp para um cliente (página ou modal). */
const SendWhatsApp = (props) => <NotificationSender channel="whatsapp" {...props} />;

export default SendWhatsApp;
