import { Link } from 'react-router';
import { motion } from 'framer-motion';
import { ArrowRight, ArrowUpRight, Layers, Monitor, MousePointer2, Video } from 'lucide-react';
import { services } from '@/data/agency';
import { DrawRule, LineMask, Reveal, STUDIO_EASE, VIEWPORT_ONCE } from '@/components/motion-primitives';

const icons = [MousePointer2, Layers, Monitor, Video];

export function Services({ detailed = false }: { detailed?: boolean }) {
	const linkLabel = detailed ? 'Talk about this' : 'Learn more';

	return (
		<section className="section services-section" id="services">
			<div className="section-head">
				<Reveal y={14} className="section-head-eyebrow">
					<p className="eyebrow">What we do</p>
				</Reveal>
				<h2>
					<LineMask inView delay={0.04}>More than clicks.</LineMask>
					<LineMask inView delay={0.14}><em>A path to customers.</em></LineMask>
				</h2>
				<Reveal delay={0.18} className="section-head-aside">
					<p>From the first scroll to the final enquiry, every part of your marketing should pull in the same direction.</p>
					{!detailed && (
						<Link className="button button--small button--dark" to="/services">
							<span className="button-label">All services</span>
							<span className="button-ic"><ArrowRight /></span>
						</Link>
					)}
				</Reveal>
			</div>

			<div className="service-ledger">
				<DrawRule />
				<ol className="service-list">
					{services.map((s, i) => {
						const Icon = icons[i];

						return (
							<motion.li
								className="service-row"
								key={s.title}
								initial={{ opacity: 0, y: 26 }}
								whileInView={{ opacity: 1, y: 0 }}
								viewport={VIEWPORT_ONCE}
								transition={{ duration: 0.68, delay: i * 0.07, ease: STUDIO_EASE }}
							>
								<span className="service-num">0{i + 1}</span>
								<div className="service-title">
									<Icon className="service-icon" size={22} strokeWidth={1.75} aria-hidden="true" />
									<h3>{s.title}</h3>
								</div>
								<div className="service-body">
									<p className="service-short">{s.short}</p>
									<p>{s.text}</p>
									{detailed && <p className="service-detail">{s.detail}</p>}
								</div>
								<Link className="service-link" to={detailed ? '/contact' : '/services'} aria-label={`${linkLabel}: ${s.title}`}>
									<ArrowUpRight size={20} />
								</Link>
							</motion.li>
						);
					})}
				</ol>
			</div>
		</section>
	);
}
