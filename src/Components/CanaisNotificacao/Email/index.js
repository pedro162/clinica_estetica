import React from 'react';
import NotificationSender from '../NotificationSender.js';

/** Envio de e-mail para um cliente (página ou modal). */
const SendEmail = (props) => <NotificationSender channel="email" {...props} />;

export default SendEmail;
