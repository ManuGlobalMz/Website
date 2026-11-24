/**
 * Delivers website contact-form emails to the agency inbox.
 *
 * Supports three delivery transports (checked in order):
 *
 * 1. SMTP mailbox (Hostinger Email, Gmail App Password, Microsoft 365, etc.)
 *    Set in `apps/web/.env` or Hostinger Node.js environment variables:
 *      SMTP_HOST=smtp.hostinger.com
 *      SMTP_PORT=465
 *      SMTP_USER=info@manuglobal.digital
 *      SMTP_PASS=<mailbox password>
 *      SMTP_FROM=info@manuglobal.digital   (optional; defaults to SMTP_USER)
 *      NOTIFY_EMAIL=info@manuglobal.digital
 *
 * 2. Resend HTTPS API (optional alternative over port 443):
 *      RESEND_API_KEY=re_...
 *      SMTP_FROM=Manu Global <info@manuglobal.digital>
 *      NOTIFY_EMAIL=info@manuglobal.digital
 *
 * 3. Web3Forms HTTPS API (optional zero-SMTP alternative):
 *      WEB3FORMS_ACCESS_KEY=<access key from web3forms.com>
 *
 * In development with none of the above set, emails are printed to the server
 * log (`delivered: false`) so the form flow can be tested locally.
 */
import nodemailer from 'nodemailer';
import logger from '@/lib/logger.server';

export type Mail = {
	to: string;
	subject: string;
	html: string;
	text: string;
	replyTo?: string;
	senderName?: string;
};

export type SendMailResult = {
	delivered: boolean;
	provider: 'smtp' | 'resend' | 'web3forms' | 'dev-log';
};

const hasSmtp = () => Boolean(process.env.SMTP_HOST && process.env.SMTP_USER && process.env.SMTP_PASS);

let cachedTransport: nodemailer.Transporter | undefined;
let cachedSignature = '';

const getSmtpTransport = (): nodemailer.Transporter => {
	const port = Number(process.env.SMTP_PORT || 465);
	const signature = `${process.env.SMTP_HOST}:${port}:${process.env.SMTP_USER}`;

	if (cachedTransport && cachedSignature === signature) {
		return cachedTransport;
	}

	cachedSignature = signature;
	cachedTransport = nodemailer.createTransport({
		host: process.env.SMTP_HOST,
		port,
		secure: port === 465,
		requireTLS: port === 587,
		auth: {
			user: process.env.SMTP_USER,
			pass: process.env.SMTP_PASS,
		},
	});

	return cachedTransport;
};

const sendViaResend = async (mail: Mail, apiKey: string): Promise<void> => {
	const from = process.env.SMTP_FROM || 'Manu Global Website <onboarding@resend.dev>';
	const response = await fetch('https://api.resend.com/emails', {
		method: 'POST',
		headers: {
			Authorization: `Bearer ${apiKey}`,
			'Content-Type': 'application/json',
		},
		body: JSON.stringify({
			from,
			to: [mail.to],
			reply_to: mail.replyTo,
			subject: mail.subject,
			html: mail.html,
			text: mail.text,
		}),
	});

	if (!response.ok) {
		const detail = await response.text().catch(() => '');

		throw new Error(`Resend API failed (${response.status}): ${detail}`);
	}
};

const sendViaWeb3Forms = async (mail: Mail, accessKey: string): Promise<void> => {
	const response = await fetch('https://api.web3forms.com/submit', {
		method: 'POST',
		headers: {
			'Content-Type': 'application/json',
			Accept: 'application/json',
		},
		body: JSON.stringify({
			access_key: accessKey,
			from_name: mail.senderName || 'Manu Global Website',
			subject: mail.subject,
			replyto: mail.replyTo,
			message: mail.text,
		}),
	});

	if (!response.ok) {
		const detail = await response.text().catch(() => '');

		throw new Error(`Web3Forms API failed (${response.status}): ${detail}`);
	}
};

export const sendMail = async (mail: Mail): Promise<SendMailResult> => {
	if (hasSmtp()) {
		const smtpUser = process.env.SMTP_USER as string;
		const fromAddress = process.env.SMTP_FROM || (smtpUser.includes('@') ? smtpUser : mail.to);

		await getSmtpTransport().sendMail({
			from: { name: 'Manu Global Website', address: fromAddress },
			to: mail.to,
			replyTo: mail.replyTo,
			subject: mail.subject,
			text: mail.text,
			html: mail.html,
		});

		return { delivered: true, provider: 'smtp' };
	}

	if (process.env.RESEND_API_KEY) {
		await sendViaResend(mail, process.env.RESEND_API_KEY);

		return { delivered: true, provider: 'resend' };
	}

	if (process.env.WEB3FORMS_ACCESS_KEY) {
		await sendViaWeb3Forms(mail, process.env.WEB3FORMS_ACCESS_KEY);

		return { delivered: true, provider: 'web3forms' };
	}

	if (process.env.NODE_ENV === 'production') {
		throw new Error(
			'Email delivery is not configured: set SMTP_HOST/SMTP_USER/SMTP_PASS, RESEND_API_KEY, or WEB3FORMS_ACCESS_KEY.',
		);
	}

	logger.info(`[mailer] No email credentials in .env yet — previewing email to ${mail.to}: "${mail.subject}"\n${mail.text}`);

	return { delivered: false, provider: 'dev-log' };
};
