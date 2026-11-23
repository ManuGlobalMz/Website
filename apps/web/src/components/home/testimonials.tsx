import { testimonials } from '@/data/agency';

/**
 * Client testimonials. Entries marked `placeholder: true` in data/agency.ts are
 * shown with a "Sample" badge so they are never mistaken for real quotes:
 * replace each with the client's own words (and their permission) before launch.
 */
export function Testimonials() {
	if (!testimonials.length) {
		return null;
	}

	return (
		<section className="section testimonials-section">
			<div className="section-head">
				<p className="eyebrow">Client words</p>
				<h2>What our clients<br /><em>say about working with us.</em></h2>
			</div>
			<div className="testimonial-grid">
				{testimonials.map(t => (
					<figure className="testimonial" key={t.organisation}>
						<span className="quote-mark" aria-hidden="true">“</span>
						{t.placeholder && <span className="sample-badge">Sample — replace with a real quote</span>}
						<blockquote>{t.quote}</blockquote>
						<figcaption>
							<strong>{t.name}</strong>
							<span>{t.role ? `${t.role}, ` : ''}{t.organisation}</span>
						</figcaption>
					</figure>
				))}
			</div>
		</section>
	);
}
