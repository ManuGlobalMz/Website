import { Link } from 'react-router';
import { Check, ArrowRight } from 'lucide-react';

export function CallToAction() {
	return (
		<section className="cta-section">
			<div className="cta-inner">
				<p className="eyebrow">Free strategy call</p>
				<h2>Less wondering what works. <em>More knowing what’s next.</em></h2>
				<div className="cta-row">
					<p>Let’s look at where you are, where you want to go and what could help you get there.</p>
					<div className="cta-actions">
						<Link className="button button--dark" to="/contact">
							<span className="button-label">Book your free strategy call</span>
							<span className="button-ic"><ArrowRight /></span>
						</Link>
						<span className="cta-note"><Check size={15} /> Free to talk. No obligation to commit.</span>
					</div>
				</div>
			</div>
		</section>
	);
}
