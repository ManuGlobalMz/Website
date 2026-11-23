import { Link } from 'react-router';
import { ArrowRight, ArrowUpRight, Play } from 'lucide-react';
import { work, videoWork } from '@/data/agency';

export function Portfolio() {
	return (
		<section className="section portfolio-section">
			<div className="section-head">
				<p className="eyebrow">Selected work</p>
				<h2>Websites and videos<br /><em>we’ve built and launched.</em></h2>
				<div className="section-head-aside">
					<Link className="button button--small button--light" to="/portfolio">
						<span className="button-label">See all work</span>
						<span className="button-ic"><ArrowRight /></span>
					</Link>
				</div>
			</div>

			<div className="work-grid">
				{work.map((w, i) => (
					<article className={`work-item ${i === 0 ? 'work-item--lead' : 'work-item--side'}`} key={w.name}>
						<a className="work-art" href={w.url} target="_blank" rel="noopener noreferrer" aria-label={`Visit the ${w.name} website (opens in a new tab)`}>
							<div className="browser-frame">
								<div className="browser-bar"><span className="dots" aria-hidden="true" /><span>{w.domain}</span></div>
								<img src={w.image} alt={w.alt} width="1440" height="900" loading="lazy" />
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
					</article>
				))}

				<article className="work-item work-item--wide">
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
					<div className="video-panel">
						{videoWork.videos.map(v => (
							<a className="video-thumb" key={v.id} href={`https://www.youtube.com/watch?v=${v.id}`} target="_blank" rel="noopener noreferrer" aria-label={`Watch ${v.title}, ${v.series}, on YouTube (opens in a new tab)`}>
								<span className="video-frame">
									<img src={`/work/tn-${v.id}.jpg`} alt="" width="960" height="540" loading="lazy" />
									<span className="play-disc"><Play size={18} fill="currentColor" /></span>
								</span>
								<span className="video-meta"><small>{v.series}</small><strong>{v.title}</strong></span>
							</a>
						))}
					</div>
				</article>
			</div>
		</section>
	);
}
