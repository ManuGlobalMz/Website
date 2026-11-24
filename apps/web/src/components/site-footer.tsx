import { Link } from 'react-router';
import { motion } from 'framer-motion';
import { ArrowUpRight, Mail } from 'lucide-react';
import { agencyName, contactEmail } from '@/data/agency';
import { mailtoHref } from '@/lib/contact-links';
import { DrawRule, LineMask, Reveal, STUDIO_EASE, VIEWPORT_ONCE } from '@/components/motion-primitives';

export function SiteFooter() {
	return (
		<footer className="site-footer">
			<Link className="footer-call" to="/contact">
				<LineMask inView>Let’s talk growth</LineMask>
				<motion.span
					className="footer-call-ic"
					initial={{ opacity: 0, scale: 0.72, rotate: -25 }}
					whileInView={{ opacity: 1, scale: 1, rotate: 0 }}
					viewport={VIEWPORT_ONCE}
					transition={{ duration: 0.75, delay: 0.14, ease: STUDIO_EASE }}
				>
					<ArrowUpRight />
				</motion.span>
			</Link>
			<DrawRule light />
			<div className="footer-top">
				<Reveal y={20} delay={0.05}>
					<Link className="wordmark" to="/">
						<img className="logo-img" src="/brand/manu-global-logo-on-dark-transparent.svg" alt={agencyName} width="482" height="132" />
					</Link>
					<p>Good marketing. Real direction.<br />For ministries, businesses and NGOs.</p>
				</Reveal>
				<Reveal y={20} delay={0.12}>
					<p className="footer-label">Explore</p>
					<div className="footer-links">
						{['Services', 'Portfolio', 'Pricing', 'About', 'Contact'].map(x => <Link key={x} to={`/${x.toLowerCase()}`}>{x}</Link>)}
					</div>
				</Reveal>
				<Reveal y={20} delay={0.18}>
					<p className="footer-label">Get in touch</p>
					<a className="footer-email" href={mailtoHref({ email: contactEmail })}><Mail size={16} />{contactEmail}</a>
				</Reveal>
			</div>
			<div className="footer-bottom">
				<span>© 2026 {agencyName}. All rights reserved.</span>
				<div>
					<Link to="/privacy-policy">Privacy Policy</Link>
					<Link to="/terms">Terms</Link>
				</div>
			</div>
		</footer>
	);
}
