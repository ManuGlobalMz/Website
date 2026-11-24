import { Link } from 'react-router';
import { motion } from 'framer-motion';
import { Check, ArrowRight } from 'lucide-react';
import { contactEmail } from '@/data/agency';
import { mailtoHref } from '@/lib/contact-links';
import { LineMask, Reveal, STUDIO_EASE, VIEWPORT_ONCE } from '@/components/motion-primitives';

const quoteFactors = [
	'The services and channels you need',
	'The number of creative assets and edits',
	'Your website size and functionality',
	'The level of ongoing campaign support',
];

export function PageContent({ page }: { page: string }) {
	if (page === 'pricing') {
		return (
			<section className="section pricing-content">
				<Reveal y={28} className="pricing-panel">
					<h2>
						<LineMask inView delay={0.04}>The right work.</LineMask>
						<LineMask inView delay={0.14}><em>Not more work.</em></LineMask>
					</h2>
					<p>Pricing is provided after we understand your goals and agree the scope. Published rates are not yet available.</p>
					<Link className="button" to="/contact">
						<span className="button-label">Discuss your scope</span>
						<span className="button-ic"><ArrowRight /></span>
					</Link>
				</Reveal>
				<div>
					<Reveal y={18}>
						<h3>What informs your quote</h3>
					</Reveal>
					{quoteFactors.map((x, i) => (
						<motion.p
							className="quote-item"
							key={x}
							initial={{ opacity: 0, y: 20 }}
							whileInView={{ opacity: 1, y: 0 }}
							viewport={VIEWPORT_ONCE}
							transition={{ duration: 0.6, delay: 0.08 + i * 0.08, ease: STUDIO_EASE }}
						>
							<Check size={19} />
							{x}
						</motion.p>
					))}
					<Reveal y={14} delay={0.36}>
						<p className="muted-note">Advertising spend is separate from agency fees. Specific costs, timelines and deliverables must be agreed in writing before work begins.</p>
					</Reveal>
				</div>
			</section>
		);
	}

	if (page === 'about') {
		return (
			<section className="section about-content">
				<div>
					<h2>
						<LineMask inView delay={0.04}>Your business is local.</LineMask>
						<LineMask inView delay={0.14}><em>Your potential isn’t.</em></LineMask>
					</h2>
				</div>
				<Reveal y={26} delay={0.1}>
					<p>You’re busy delivering the service your customers rely on. Marketing shouldn’t add another pile of guesswork to your day.</p>
					<p>We bring ads, creative, websites and short-form video into one connected approach — with customer enquiries and booked appointments as the focus.</p>
					<h3>A practical partner for local businesses.</h3>
					<p>We focus on ministries, businesses and NGOs — from churches and nonprofits to local service businesses — making your mission or offer easy to understand, easy to find and easy to act on.</p>
					<p>Remote collaboration. Clear communication. Work shaped around your business, wherever you are internationally.</p>
				</Reveal>
			</section>
		);
	}

	const privacy = page === 'privacy-policy';

	return (
		<section className="section legal-content">
			<p className="muted-note">Last updated: 18 November 2026. Agency identity and legal contact details must be completed before launch.</p>
			{privacy ? (
				<>
					<h2>Information you provide</h2>
					<p>The contact form collects your name, email address, business name, market, service interest and message. Please do not submit sensitive personal information.</p>
					<h2>How it is used</h2>
					<p>Information is used to respond to your enquiry, discuss your requirements and arrange a strategy call. Submitting an enquiry does not sign you up for marketing emails.</p>
					<h2>Storage and access</h2>
					<p>Submissions are stored in the website’s database and are not publicly readable. Hosting providers process information needed to operate the site. Information should be retained only as long as needed to manage your enquiry and meet legal obligations.</p>
					<h2>Your choices</h2>
					<p>You may request access, correction or deletion of your enquiry using the contact form. Depending on your jurisdiction, you may also have rights to object to processing or complain to a data protection authority.</p>
					<h2>Cookies and external resources</h2>
					<p>This site does not intentionally install advertising or analytics cookies. Fonts and images are delivered by external providers, which may receive technical information such as your IP address.</p>
				</>
			) : (
				<>
					<h2>Using this website</h2>
					<p>This website provides general information about digital marketing services. You agree not to misuse the site, submit unlawful content or attempt unauthorised access.</p>
					<h2>Enquiries and strategy calls</h2>
					<p>A request for a free strategy call does not confirm an appointment or create a service agreement. A time must be agreed separately. The call carries no obligation to purchase services.</p>
					<h2>Service agreements and pricing</h2>
					<p>Scope, prices, payment terms, timelines and responsibilities are agreed separately in writing before paid work begins. No published information here is a binding quotation.</p>
					<h2>Illustrative work and outcomes</h2>
					<p>Portfolio designs and the phone advertisement are illustrative concepts, not client case studies. No customer numbers, revenue, advertising return or other marketing outcome is guaranteed.</p>
					<h2>Intellectual property and liability</h2>
					<p>Website materials may not be reproduced commercially without permission. Nothing in these terms excludes liability that cannot lawfully be excluded or limits mandatory consumer rights.</p>
				</>
			)}
			<h2>Questions</h2>
			<p>Use the <Link to="/contact">contact form</Link> or email <a href={mailtoHref({ email: contactEmail })}>{contactEmail}</a> for questions about these terms or your information.</p>
		</section>
	);
}
