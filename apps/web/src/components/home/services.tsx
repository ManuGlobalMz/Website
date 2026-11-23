import { Link } from 'react-router';
import { ArrowRight, ArrowUpRight, Layers, Monitor, MousePointer2, Video } from 'lucide-react';
import { services } from '@/data/agency';

const icons = [MousePointer2, Layers, Monitor, Video];

export function Services({ detailed = false }: { detailed?: boolean }) {
	const linkLabel = detailed ? 'Talk about this' : 'Learn more';

	return (
		<section className="section services-section" id="services">
			<div className="section-head">
				<p className="eyebrow">What we do</p>
				<h2>More than clicks.<br /><em>A path to customers.</em></h2>
				<div className="section-head-aside">
					<p>From the first scroll to the final enquiry, every part of your marketing should pull in the same direction.</p>
					{!detailed && (
						<Link className="button button--small button--dark" to="/services">
							<span className="button-label">All services</span>
							<span className="button-ic"><ArrowRight /></span>
						</Link>
					)}
				</div>
			</div>

			<ol className="service-list">
				{services.map((s, i) => {
					const Icon = icons[i];

					return (
						<li className="service-row" key={s.title}>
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
						</li>
					);
				})}
			</ol>
		</section>
	);
}
