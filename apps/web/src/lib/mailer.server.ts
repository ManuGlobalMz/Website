/**
 * Sends email through an SMTP mailbox (Hostinger Email by default).
 *
 * Configure with environment variables (in hPanel: the Node.js app's
 * environment variables, or an `.env` file next to package.json in apps/web):
 *
 *   SMTP_HOST=smtp.hostinger.com
 *   SMTP_PORT=465
 *   SMTP_USER=info@manuglobal.digital
 *   SMTP_PASS=<the mailbox password>
 *   NOTIFY_EMAIL=info@manuglobal.digital   (optional: where enquiries go)
 *
 * In development with no SMTP settings, emails are printed to the server log
 * instead of sent, so the form can be tested locally.
 */
import nodemailer from 'nodemailer';
import logger from '@/lib/logger.server';

type Mail = { to: string; subject: string; html: string; text: string; replyTo?: string };

const isConfigured = () => Boolean(process.env.SMTP_HOST && process.env.SMTP_USER && process.env.SMTP_PASS);

let transport: nodemailer.Transporter | undefined;

const getTransport = (): nodemailer.Transporter => {
	if (transport) {
		return transport;
	}

	const port = Number(process.env.SMTP_PORT || 465);

	transport = nodemailer.createTransport({
		host: process.env.SMTP_HOST,
		port,
		secure: port === 465,
		auth: { user: process.env.SMTP_USER, pass: process.env.SMTP_PASS },
	});

	return transport;
};

export const sendMail = async (mail: Mail): Promise<void> => {
	if (!isConfigured()) {
		if (process.env.NODE_ENV === 'production') {
			throw new Error('Email is not configured: set SMTP_HOST, SMTP_USER and SMTP_PASS');
		}

		logger.info(`[mailer] SMTP not configured; would send to ${mail.to}: "${mail.subject}"\n${mail.text}`);

		return;
	}

	await getTransport().sendMail({
		// Hostinger only relays mail sent from the mailbox you log in with.
		from: { name: 'Website enquiries', address: process.env.SMTP_USER as string },
		to: mail.to,
		replyTo: mail.replyTo,
		subject: mail.subject,
		text: mail.text,
		html: mail.html,
	});
};
