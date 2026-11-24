import { Link } from 'react-router';
import { ArrowUpRight, Mail } from 'lucide-react';
import { agencyName, contactEmail } from '@/data/agency';
import { mailtoHref } from '@/lib/contact-links';

export function SiteFooter() {
	return (
		<footer className="site-footer">
			<Link className="footer-call" to="/contact">
				<span>Let’s talk growth</span>
				<span className="footer-call-ic"><ArrowUpRight /></span>
			</Link>
			<div className="footer-top">
				<div>
					<Link className="wordmark" to="/">
						<img className="logo-img" src="/brand/manu-global-logo-on-dark-transparent.svg" alt={agencyName} width="482" height="132"/>
					</Link>
					<p>Good marketing. Real direction.<br />For ministries, businesses and NGOs.</p>
				</div>
				<div>
					<p className="footer-label">Explore</p>
					<div className="footer-links">
						{['Services', 'Portfolio', 'Pricing', 'About', 'Contact'].map(x => <Link key={x} to={`/${x.toLowerCase()}`}>{x}</Link>)}
					</div>
				</div>
				<div>
					<p className="footer-label">Get in touch</p>
					<a className="footer-email" href={mailtoHref({ email: contactEmail })}><Mail size={16} />{contactEmail}</a>
				</div>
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
