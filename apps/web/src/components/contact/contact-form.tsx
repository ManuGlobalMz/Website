import { Link } from 'react-router';
import { motion } from 'framer-motion';
import { CheckCircle2, ArrowRight, Mail } from 'lucide-react';
import { contactEmail } from '@/data/agency';
import { mailtoHref } from '@/lib/contact-links';
import { useFormSubmission } from '@/hooks/use-form-submission';
import { postJson } from '@/lib/post-json';
import { LineMask, Reveal, STUDIO_EASE, VIEWPORT_ONCE } from '@/components/motion-primitives';

const contactSteps = [
	{
		title: '01 · Tell us about your business',
		body: 'A few details help us understand what matters to you.',
	},
	{
		title: '02 · Agree a time to talk',
		body: 'We’ll use your email to arrange the free strategy call.',
	},
	{
		title: '03 · Get a clearer direction',
		body: 'Discuss your customer journey and practical next steps.',
	},
];

export function ContactForm() {
	const form = useFormSubmission({ submit: values => postJson('/api/contact', values) });

	return (
		<section className="section contact-layout">
			<div>
				<h2>
					<LineMask inView delay={0.04}>A conversation.</LineMask>
					<LineMask inView delay={0.14}><em>Not a sales pitch.</em></LineMask>
				</h2>
				<Reveal y={18} delay={0.14}>
					<p>Share your goals, the challenges you’re facing and what you’ve tried so far.</p>
					<a className="email-card" href={mailtoHref({ email: contactEmail, subject: 'Enquiry from the website' })}>
						<span className="icon-disc"><Mail size={20} strokeWidth={1.75} /></span>
						<span><small>Prefer email? Write to us at</small><strong>{contactEmail}</strong></span>
					</a>
				</Reveal>
				<ol className="steps">
					{contactSteps.map((step, i) => (
						<motion.li
							key={step.title}
							initial={{ opacity: 0, y: 18 }}
							whileInView={{ opacity: 1, y: 0 }}
							viewport={VIEWPORT_ONCE}
							transition={{ duration: 0.6, delay: 0.16 + i * 0.08, ease: STUDIO_EASE }}
						>
							<strong>{step.title}</strong>
							<p>{step.body}</p>
						</motion.li>
					))}
				</ol>
			</div>
			<Reveal y={32} delay={0.12}>
				<form className="contact-form" onSubmit={form.onSubmit}>
					<input {...form.honeypotProps} />
					<div className="form-row">
						<label>Your name<input name="name" required maxLength={120} autoComplete="name" placeholder="Full name" /></label>
						<label>Email address<input name="email" type="email" required autoComplete="email" placeholder="you@yourbusiness.com" /></label>
					</div>
					<label>Business name<input name="business" required maxLength={200} placeholder="Your business" /></label>
					<div className="form-row">
						<label>Where are you based?<input name="market" maxLength={100} autoComplete="country-name" placeholder="Your country" /></label>
						<label>What do you need?
							<select name="service">
								<option>Help choosing the right approach</option>
								<option>Meta & Google Ads</option>
								<option>Ad creatives</option>
								<option>Website</option>
								<option>Short-form video</option>
							</select>
						</label>
					</div>
					<label>What would you like to achieve?<textarea name="message" required maxLength={5000} rows={4} placeholder="Tell us about your goals and your biggest marketing challenge." /></label>
					<label className="consent-label"><input type="checkbox" name="consent" value="true" required /><span>I agree to be contacted about my enquiry and have read the <Link to="/privacy-policy">Privacy Policy</Link>.</span></label>
					{Object.entries(form.fieldErrors).map(([key, error]) => <p className="form-error" key={key}>{key}: {error}</p>)}
					<button className="button" disabled={form.isSubmitting}>
						<span className="button-label">{form.isSubmitting ? 'Sending your request…' : 'Request my free strategy call'}</span>
						<span className="button-ic"><ArrowRight /></span>
					</button>
					<div aria-live="polite">
						{form.isSuccess && <p className="form-success"><CheckCircle2 size={20} /> Thank you — your request has been sent. We’ll reply by email to agree a call time.</p>}
						{form.isError && <p className="form-error">{form.errorStatus === 429 ? 'Too many requests. Please wait a few minutes and try again.' : 'Your request could not be sent. Please check your details and try again.'}</p>}
					</div>
					<small>This is a call request, not a confirmed appointment.</small>
				</form>
			</Reveal>
		</section>
	);
}
