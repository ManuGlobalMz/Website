import { Link } from 'react-router';
import { ArrowRight, Layers, Monitor, MousePointer2, Video } from 'lucide-react';
import { services } from '@/data/agency';

const icons = [MousePointer2, Layers, Monitor, Video];

export function Services({ detailed = false }: { detailed?: boolean }) {
	const linkLabel = detailed ? 'Talk about this' : 'Learn more';

	return (
		<section className="section services-section" id="services">
			<div className="services-layout">
				<div className="services-intro">
					<h2>More than clicks.<br />A path to customers.</h2>
					<p>From the first scroll to the final enquiry, every part of your marketing should pull in the same direction.</p>
					{!detailed && (
						<Link className="button button--small button--dark" to="/services">
							<span className="button-label">All services</span>
							<span className="button-ic"><ArrowRight /></span>
						</Link>
					)}
				</div>
				<ul className="service-list">
					{services.map((s, i) => {
						const Icon = icons[i];

						return (
							<li className="service-row" key={s.title}>
								<Icon className="service-icon" size={24} strokeWidth={1.5} aria-hidden="true" />
								<div className="service-body">
									<h3>{s.title}</h3>
									<p>{s.text}</p>
									{detailed && <p className="service-detail">{s.detail}</p>}
								</div>
								<Link className="service-link" to={detailed ? '/contact' : '/services'} aria-label={`${linkLabel}: ${s.title}`}>
									<span>{linkLabel}</span>
									<ArrowRight size={16} />
								</Link>
							</li>
						);
					})}
				</ul>
			</div>
		</section>
	);
}
