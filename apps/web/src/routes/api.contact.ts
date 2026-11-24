/**
 * POST /api/contact — validates the strategy-call / contact enquiry and sends
 * it to the agency inbox (NOTIFY_EMAIL, default info@manuglobal.digital) with
 * Reply-To set to the visitor's email address.
 */
import { RateLimiterMemory } from 'rate-limiter-flexible';
import { z } from 'zod';
import { contactEmail, agencyName } from '@/data/agency';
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
	consent: z.union([z.literal(true), z.literal('true'), z.literal('on')], {
		error: 'Please agree to be contacted.',
	}),
});

const escapeHtml = (value: string) =>
	value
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
		const data = Object.fromEntries(
			parsed.error.issues.map(issue => [String(issue.path[0]), { message: issue.message }]),
		);

		return json({ message: 'Please check the highlighted fields.', data }, { status: 400 });
	}

	const enquiry = parsed.data;
	const recipient = process.env.NOTIFY_EMAIL || contactEmail;
	const rows: [string, string][] = [
		['Name', enquiry.name],
		['Email', enquiry.email],
		['Organisation', enquiry.business],
		['Based in', enquiry.market || 'Not specified'],
		['Needs', enquiry.service || 'Not specified'],
	];

	const text = [
		`New strategy call enquiry — ${agencyName}`,
		'----------------------------------------',
		...rows.map(([label, value]) => `${label}: ${value}`),
		'',
		'Message:',
		enquiry.message,
		'',
		`Reply directly to this email to answer ${enquiry.name} (${enquiry.email}).`,
	].join('\n');

	const html = `
		<div style="font-family:-apple-system,BlinkMacSystemFont,'Segoe UI',Roboto,sans-serif;max-width:600px;margin:0 auto;border:1px solid #d8dfe9;background:#ffffff;color:#0b1f3a">
			<div style="padding:20px 24px;background:#0b1f3a;color:#f7f5f0;border-bottom:3px solid #f2a93b">
				<div style="font-size:11px;letter-spacing:0.14em;text-transform:uppercase;color:#f2a93b;font-weight:700">${escapeHtml(agencyName)} · Website Enquiry</div>
				<h2 style="margin:6px 0 0;font-size:20px;color:#ffffff">New strategy call request from ${escapeHtml(enquiry.name)}</h2>
			</div>
			<div style="padding:24px">
				<table style="width:100%;border-collapse:collapse;font-size:14px">
					${rows
						.map(
							([label, value]) =>
								`<tr><td style="padding:8px 16px 8px 0;color:#4b5b71;width:120px;border-bottom:1px solid #eef1f6">${label}</td><td style="padding:8px 0;color:#0b1f3a;font-weight:600;border-bottom:1px solid #eef1f6">${escapeHtml(value)}</td></tr>`,
						)
						.join('')}
				</table>
				<div style="margin-top:22px;font-size:12px;letter-spacing:0.08em;text-transform:uppercase;color:#4b5b71;font-weight:600">What they want to achieve</div>
				<div style="margin-top:8px;padding:16px;background:#f7f5f0;border-left:3px solid #f2a93b;font-size:15px;line-height:1.55;white-space:pre-wrap;color:#0b1f3a">${escapeHtml(enquiry.message)}</div>
				<p style="margin:24px 0 0;font-size:13px;color:#4b5b71">
					Hit <strong>Reply</strong> or email <a href="mailto:${escapeHtml(enquiry.email)}" style="color:#0b1f3a;font-weight:600">${escapeHtml(enquiry.email)}</a> to arrange the call.
				</p>
			</div>
		</div>
	`;

	const result = await sendMail({
		to: recipient,
		replyTo: enquiry.email,
		senderName: enquiry.name,
		subject: `New website enquiry from ${enquiry.name} (${enquiry.business})`.slice(0, 150),
		text,
		html,
	});

	return json({ ok: true, delivered: result.delivered, provider: result.provider });
});

export const loader = withApi(async () => apiError(405, 'Method not allowed'));
