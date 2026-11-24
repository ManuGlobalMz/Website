import { useRef } from 'react';
import { Link } from 'react-router';
import { motion, useScroll, useTransform } from 'framer-motion';
import { ArrowRight, ArrowUpRight, Play } from 'lucide-react';
import { work, videoWork } from '@/data/agency';
import { DrawRule, LineMask, Reveal, STUDIO_EASE, VIEWPORT_ONCE } from '@/components/motion-primitives';

export function Portfolio() {
	const gridRef = useRef<HTMLDivElement | null>(null);
	const { scrollYProgress } = useScroll({
		target: gridRef,
		offset: ['start end', 'end start'],
	});
	const sideY = useTransform(scrollYProgress, [0, 1], [28, -28]);

	return (
		<section className="section portfolio-section">
			<div className="section-head">
				<Reveal y={14} className="section-head-eyebrow">
					<p className="eyebrow">Selected work</p>
				</Reveal>
				<h2>
					<LineMask inView delay={0.04}>Websites and videos</LineMask>
					<LineMask inView delay={0.14}><em>we’ve built and launched.</em></LineMask>
				</h2>
				<Reveal delay={0.18} className="section-head-aside">
					<Link className="button button--small button--light" to="/portfolio">
						<span className="button-label">See all work</span>
						<span className="button-ic"><ArrowRight /></span>
					</Link>
				</Reveal>
			</div>

			<div className="work-grid" ref={gridRef}>
				{work.map((w, i) => (
					<motion.article
						className={`work-item ${i === 0 ? 'work-item--lead' : 'work-item--side'}`}
						key={w.name}
						style={i === 1 ? { y: sideY } : undefined}
						initial={{ opacity: 0, y: 44 }}
						whileInView={{ opacity: 1, y: 0 }}
						viewport={VIEWPORT_ONCE}
						transition={{ duration: 0.85, delay: i * 0.14, ease: STUDIO_EASE }}
					>
						<a className="work-art" href={w.url} target="_blank" rel="noopener noreferrer" aria-label={`Visit the ${w.name} website (opens in a new tab)`}>
							<div className="browser-frame">
								<div className="browser-bar"><span className="dots" aria-hidden="true" /><span>{w.domain}</span></div>
								<motion.img
									src={w.image}
									alt={w.alt}
									width="1440"
									height="900"
									loading="lazy"
									initial={{ scale: 1.06 }}
									whileInView={{ scale: 1 }}
									viewport={VIEWPORT_ONCE}
									transition={{ duration: 1.1, delay: i * 0.14, ease: STUDIO_EASE }}
								/>
							</div>
						</a>
						<div className="project-info">
							<span className="project-index">0{i + 1}</span>
							<div>
								<span className="project-tag">{w.tag}</span>
								<h3>{w.name}</h3>
								<p>{w.summary}</p>
							</div>
							<a className="project-visit" href={w.url} target="_blank" rel="noopener noreferrer" aria-label={`Open ${w.name} (opens in a new tab)`}>
								<ArrowUpRight size={18} />
							</a>
						</div>
					</motion.article>
				))}

				<motion.article
					className="work-item work-item--wide"
					initial={{ opacity: 0, y: 40 }}
					whileInView={{ opacity: 1, y: 0 }}
					viewport={VIEWPORT_ONCE}
					transition={{ duration: 0.85, ease: STUDIO_EASE }}
				>
					<div className="project-info">
						<span className="project-index">0{work.length + 1}</span>
						<div>
							<span className="project-tag">{videoWork.tag}</span>
							<h3>{videoWork.name}</h3>
							<p>{videoWork.summary}</p>
						</div>
						<a className="button button--small work-link" href={videoWork.url} target="_blank" rel="noopener noreferrer">
							<span className="button-label">Watch the channel on YouTube</span>
							<span className="button-ic"><ArrowRight /></span>
						</a>
					</div>
					<DrawRule light className="work-wide-rule" />
					<div className="video-panel">
						{videoWork.videos.map((v, idx) => (
							<motion.a
								className="video-thumb"
								key={v.id}
								href={`https://www.youtube.com/watch?v=${v.id}`}
								target="_blank"
								rel="noopener noreferrer"
								aria-label={`Watch ${v.title}, ${v.series}, on YouTube (opens in a new tab)`}
								initial={{ opacity: 0, y: 28 }}
								whileInView={{ opacity: 1, y: 0 }}
								viewport={VIEWPORT_ONCE}
								transition={{ duration: 0.72, delay: 0.08 + idx * 0.1, ease: STUDIO_EASE }}
							>
								<span className="video-frame">
									<img src={`/work/tn-${v.id}.jpg`} alt="" width="960" height="540" loading="lazy" />
									<span className="play-disc"><Play size={18} fill="currentColor" /></span>
								</span>
								<span className="video-meta"><small>{v.series}</small><strong>{v.title}</strong></span>
							</motion.a>
						))}
					</div>
				</motion.article>
			</div>
		</section>
	);
}
