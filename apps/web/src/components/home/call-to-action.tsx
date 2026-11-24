import { Link } from 'react-router';
import { Check, ArrowRight } from 'lucide-react';
import { DrawRule, LineMask, Reveal } from '@/components/motion-primitives';

export function CallToAction() {
	return (
		<section className="cta-section">
			<div className="cta-orbits" aria-hidden="true">
				<span className="cta-orbit cta-orbit--1" />
				<span className="cta-orbit cta-orbit--2" />
				<span className="cta-orbit cta-orbit--3" />
			</div>
			<div className="cta-inner">
				<Reveal y={14}>
					<p className="eyebrow">Free strategy call</p>
				</Reveal>
				<h2>
					<LineMask inView delay={0.04}>Less wondering what works.</LineMask>
					<LineMask inView delay={0.15}><em>More knowing what’s next.</em></LineMask>
				</h2>
				<DrawRule className="cta-rule" delay={0.2} />
				<Reveal delay={0.24} className="cta-row">
					<p>Let’s look at where you are, where you want to go and what could help you get there.</p>
					<div className="cta-actions">
						<Link className="button button--dark" to="/contact">
							<span className="button-label">Book your free strategy call</span>
							<span className="button-ic"><ArrowRight /></span>
						</Link>
						<span className="cta-note"><Check size={15} /> Free to talk. No obligation to commit.</span>
					</div>
				</Reveal>
			</div>
		</section>
	);
}
