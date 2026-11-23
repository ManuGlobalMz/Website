/**
 * POST /api/contact — the contact form. Validates the enquiry and emails it to
 * the agency inbox (NOTIFY_EMAIL, default info@manuglobal.digital). Nothing is
 * stored: the inbox is the record.
 */
import { RateLimiterMemory } from 'rate-limiter-flexible';
import { z } from 'zod';
import { apiError, json, readJsonBody, withApi } from '@/lib/api.server';
import { sendMail } from '@/lib/mailer.server';
import { clientIdentifier } from '@/lib/rate-limit.server';

// Stricter than the general API limit: five enquiries per visitor per 10 minutes.
const contactLimiter = new RateLimiterMemory({ points: 5, duration: 10 * 60 });

const Enquiry = z.object({
	name: z.string().trim().min(1, 'Please enter your name.').max(120),
	email: z.email('Please enter a valid email address.').max(254),
	business: z.string().trim().min(1, 'Please enter your organisation’s name.').max(200),
	market: z.string().trim().max(100).optional().default(''),
	service: z.string().trim().max(100).optional().default(''),
	message: z.string().trim().min(1, 'Please tell us a little about what you need.').max(5000),
	consent: z.union([z.literal(true), z.literal('true'), z.literal('on')], { error: 'Please agree to be contacted.' }),
});

const escapeHtml = (value: string) => value
	.replace(/&/g, '&amp;')
	.replace(/</g, '&lt;')
	.replace(/>/g, '&gt;')
	.replace(/"/g, '&quot;');

export const action = withApi(async ({ request }) => {
	if (request.method !== 'POST') {
		return apiError(405, 'Method not allowed');
	}

	try {
		await contactLimiter.consume(clientIdentifier(request));
	} catch {
		return apiError(429, 'Too many requests, please try again later');
	}

	const parsed = Enquiry.safeParse(await readJsonBody(request));

	if (!parsed.success) {
		// Same shape PocketBase used, so the form shows each message under its field.
		const data = Object.fromEntries(parsed.error.issues.map(issue => [String(issue.path[0]), { message: issue.message }]));

		return json({ message: 'Please check the highlighted fields.', data }, { status: 400 });
	}

	const enquiry = parsed.data;
	const rows: [string, string][] = [
		['Name', enquiry.name],
		['Email', enquiry.email],
		['Organisation', enquiry.business],
		['Based in', enquiry.market],
		['Needs', enquiry.service],
	];

	const text = [
		'New enquiry from the website',
		'',
		...rows.map(([label, value]) => `${label}: ${value}`),
		'',
		'Message:',
		enquiry.message,
		'',
		`Reply to this email to answer ${enquiry.name} directly.`,
	].join('\n');

	const html = `
		<h2 style="font-family:sans-serif">New enquiry from the website</h2>
		<table style="font-family:sans-serif;border-collapse:collapse">
			${rows.map(([label, value]) => `<tr><td style="padding:4px 16px 4px 0;color:#6a6f72">${label}</td><td style="padding:4px 0"><strong>${escapeHtml(value)}</strong></td></tr>`).join('')}
		</table>
		<p style="font-family:sans-serif;color:#6a6f72;margin-top:20px">Message</p>
		<p style="font-family:sans-serif;white-space:pre-wrap">${escapeHtml(enquiry.message)}</p>
		<p style="font-family:sans-serif;color:#6a6f72;margin-top:20px">Reply to this email to answer ${escapeHtml(enquiry.name)} directly.</p>
	`;

	await sendMail({
		to: process.env.NOTIFY_EMAIL || 'info@manuglobal.digital',
		replyTo: enquiry.email,
		subject: `New website enquiry from ${enquiry.name}`.slice(0, 150),
		text,
		html,
	});

	return json({ ok: true });
});

export const loader = withApi(async () => apiError(405, 'Method not allowed'));
