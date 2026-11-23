import { Link } from 'react-router';
import { ArrowDown, ArrowRight, ArrowUpRight, Check, Play } from 'lucide-react';

const pillars = ['The right message.', 'The right people.', 'The right next step.'];

export function Hero() {
	return (
		<section className="hero">
			<p className="eyebrow">Digital marketing agency · Working internationally</p>

			<h1 className="hero-title">
				<span>More customers.</span>
				<em>Less guesswork.</em>
			</h1>

			<div className="hero-grid">
				<div className="hero-copy">
					<p className="hero-description">
						We run your ads, design your creatives and build the website that turns clicks into real
						conversations — for ministries, businesses and NGOs internationally.
					</p>
					<div className="hero-actions">
						<Link className="button" to="/contact">
							<span className="button-label">Book your free strategy call</span>
							<span className="button-ic"><ArrowRight /></span>
						</Link>
						<Link className="text-link" to="/portfolio">See our work <ArrowUpRight size={17} /></Link>
					</div>
					<ul className="hero-checks">
						<li><Check size={15} /> No pressure. No obligation.</li>
						<li><Check size={15} /> A clear plan for your organisation.</li>
					</ul>
				</div>

				<figure className="hero-work">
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
					<Link className="hero-shot hero-shot--video" to="/portfolio" aria-label="Timeless Netiv’s Arrival series, which we edit — see it in our work">
						<span className="video-frame">
							<img src="/work/tn-WXHB9VCTCgU.jpg" alt="" width="960" height="540" />
							<span className="play-disc"><Play size={16} fill="currentColor" /></span>
						</span>
					</Link>
					<figcaption>
						Recent work: the New Life Hope Foundation website and Timeless Netiv’s <em>Arrival</em> series.
					</figcaption>
				</figure>
			</div>

			<div className="hero-pillars">
				{pillars.map((p, i) => (
					<span className="hero-pillar" key={p}><small>0{i + 1}</small>{p}</span>
				))}
				<a className="hero-scroll" href="#services">See how we help <span><ArrowDown size={14} /></span></a>
			</div>
		</section>
	);
}
