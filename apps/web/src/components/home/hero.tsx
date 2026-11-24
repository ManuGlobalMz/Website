import { useRef } from 'react';
import { Link } from 'react-router';
import { motion, useScroll, useTransform } from 'framer-motion';
import { ArrowDown, ArrowRight, ArrowUpRight, Check, Play } from 'lucide-react';
import { DrawRule, LineMask, Reveal, STUDIO_EASE } from '@/components/motion-primitives';

const pillars = ['The right message.', 'The right people.', 'The right next step.'];

export function Hero() {
	const heroRef = useRef<HTMLElement | null>(null);
	const { scrollYProgress } = useScroll({
		target: heroRef,
		offset: ['start start', 'end start'],
	});

	const siteY = useTransform(scrollYProgress, [0, 1], [0, -28]);
	const videoY = useTransform(scrollYProgress, [0, 1], [0, -68]);

	return (
		<section className="hero" ref={heroRef}>
			{/* Subtle orbital backdrop echoing the Manu Global logo ring */}
			<svg
				className="hero-orbit"
				viewBox="0 0 900 900"
				fill="none"
				aria-hidden="true"
			>
				<g className="hero-orbit-ring hero-orbit-ring--outer">
					<ellipse
						cx="450"
						cy="450"
						rx="410"
						ry="148"
						transform="rotate(-20 450 450)"
						stroke="rgba(242, 169, 59, 0.16)"
						strokeWidth="1"
					/>
					<circle cx="75" cy="586" r="4" fill="#f2a93b" opacity="0.65" />
				</g>
				<g className="hero-orbit-ring hero-orbit-ring--inner">
					<ellipse
						cx="450"
						cy="450"
						rx="290"
						ry="104"
						transform="rotate(-20 450 450)"
						stroke="rgba(201, 211, 227, 0.12)"
						strokeWidth="1"
						strokeDasharray="4 8"
					/>
				</g>
			</svg>

			<Reveal inView={false} y={14} duration={0.6}>
				<p className="eyebrow eyebrow--live">Digital marketing agency · Working internationally</p>
			</Reveal>

			<h1 className="hero-title">
				<LineMask delay={0.06} duration={0.86}>More customers.</LineMask>
				<LineMask delay={0.18} duration={0.9} className="hero-title-em">
					<em>Less guesswork.</em>
				</LineMask>
			</h1>

			<div className="hero-grid">
				<div className="hero-copy">
					<Reveal inView={false} delay={0.28} y={22}>
						<p className="hero-description">
							We run your ads, design your creatives and build the website that turns clicks into real
							conversations — for ministries, businesses and NGOs internationally.
						</p>
					</Reveal>

					<Reveal inView={false} delay={0.38} y={20}>
						<div className="hero-actions">
							<Link className="button" to="/contact">
								<span className="button-label">Book your free strategy call</span>
								<span className="button-ic"><ArrowRight /></span>
							</Link>
							<Link className="text-link" to="/portfolio">See our work <ArrowUpRight size={17} /></Link>
						</div>
					</Reveal>

					<Reveal inView={false} delay={0.46} y={18}>
						<ul className="hero-checks">
							<li><Check size={15} /> No pressure. No obligation.</li>
							<li><Check size={15} /> A clear plan for your organisation.</li>
						</ul>
					</Reveal>
				</div>

				<figure className="hero-work">
					<motion.div
						style={{ y: siteY }}
						initial={{ opacity: 0, y: 38, scale: 0.97 }}
						animate={{ opacity: 1, y: 0, scale: 1 }}
						transition={{ duration: 0.92, delay: 0.2, ease: STUDIO_EASE }}
					>
						<Link className="hero-shot hero-shot--site" to="/portfolio" aria-label="New Life Hope Foundation website — see it in our work">
							<span className="browser-frame">
								<span className="browser-bar"><span className="dots" aria-hidden="true" /><span>newlifehope.net</span></span>
								<img
									src="/work/newlifehope-desktop.jpg"
									alt="Homepage of the New Life Hope Foundation website we built"
									width="1440"
									height="900"
									fetchPriority="high"
								/>
							</span>
						</Link>
					</motion.div>

					<motion.div
						className="hero-shot-video-wrap"
						style={{ y: videoY }}
						initial={{ opacity: 0, y: 48, x: -16 }}
						animate={{ opacity: 1, y: 0, x: 0 }}
						transition={{ duration: 0.95, delay: 0.36, ease: STUDIO_EASE }}
					>
						<Link className="hero-shot hero-shot--video" to="/portfolio" aria-label="Timeless Netiv’s Arrival series, which we edit — see it in our work">
							<span className="video-frame">
								<img src="/work/tn-WXHB9VCTCgU.jpg" alt="" width="960" height="540" />
								<span className="play-disc play-disc--pulse"><Play size={16} fill="currentColor" /></span>
							</span>
						</Link>
					</motion.div>

					<motion.figcaption
						initial={{ opacity: 0 }}
						animate={{ opacity: 1 }}
						transition={{ duration: 0.7, delay: 0.55 }}
					>
						Recent work: the New Life Hope Foundation website and Timeless Netiv’s <em>Arrival</em> series.
					</motion.figcaption>
				</figure>
			</div>

			<div className="hero-pillars-wrap">
				<DrawRule light inView={false} delay={0.42} />
				<div className="hero-pillars">
					{pillars.map((p, i) => (
						<motion.span
							className="hero-pillar"
							key={p}
							initial={{ opacity: 0, y: 16 }}
							animate={{ opacity: 1, y: 0 }}
							transition={{ duration: 0.65, delay: 0.48 + i * 0.08, ease: STUDIO_EASE }}
						>
							<small>0{i + 1}</small>
							{p}
						</motion.span>
					))}
					<motion.a
						className="hero-scroll"
						href="#services"
						initial={{ opacity: 0, y: 16 }}
						animate={{ opacity: 1, y: 0 }}
						transition={{ duration: 0.65, delay: 0.72, ease: STUDIO_EASE }}
					>
						See how we help <span><ArrowDown size={14} /></span>
					</motion.a>
				</div>
			</div>
		</section>
	);
}
