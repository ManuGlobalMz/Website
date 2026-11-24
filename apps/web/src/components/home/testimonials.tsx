import { motion } from 'framer-motion';
import { testimonials } from '@/data/agency';
import { LineMask, Reveal, STUDIO_EASE, VIEWPORT_ONCE } from '@/components/motion-primitives';

/**
 * Client testimonials. Renders an architectural spotlight layout when there is a
 * single featured client quote, and a balanced two-column grid when multiple
 * quotes are present.
 */
export function Testimonials() {
	if (!testimonials.length) {
		return null;
	}

	const single = testimonials.length === 1;

	return (
		<section className="section testimonials-section">
			<div className="section-head">
				<Reveal y={14} className="section-head-eyebrow">
					<p className="eyebrow">Client words</p>
				</Reveal>
				<h2>
					<LineMask inView delay={0.04}>What our clients</LineMask>
					<LineMask inView delay={0.14}><em>say about working with us.</em></LineMask>
				</h2>
			</div>
			<div className={single ? 'testimonial-grid testimonial-grid--single' : 'testimonial-grid'}>
				{testimonials.map((t, i) => (
					<motion.figure
						className={single ? 'testimonial testimonial--featured' : 'testimonial'}
						key={`${t.name}-${t.organisation}`}
						initial={{ opacity: 0, y: 36 }}
						whileInView={{ opacity: 1, y: 0 }}
						viewport={VIEWPORT_ONCE}
						transition={{ duration: 0.8, delay: i * 0.12, ease: STUDIO_EASE }}
					>
						<motion.span
							className="quote-mark"
							aria-hidden="true"
							initial={{ opacity: 0, scale: 0.7, y: 12 }}
							whileInView={{ opacity: 1, scale: 1, y: 0 }}
							viewport={VIEWPORT_ONCE}
							transition={{ duration: 0.65, delay: 0.14 + i * 0.12, ease: STUDIO_EASE }}
						>
							“
						</motion.span>
						<div className="testimonial-body">
							{t.placeholder && <span className="sample-badge">Sample — replace with a real quote</span>}
							<blockquote>{t.quote}</blockquote>
							<figcaption>
								<strong>{t.name}</strong>
								<span>{t.role ? `${t.role}, ` : ''}{t.organisation}</span>
							</figcaption>
						</div>
					</motion.figure>
				))}
			</div>
		</section>
	);
}
