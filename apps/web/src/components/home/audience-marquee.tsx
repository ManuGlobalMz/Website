const audiences = ['Ministries & churches', 'NGOs & nonprofits', 'Small businesses', 'Clinics & salons', 'Local services'];

/** "We work with" band. The list is rendered twice so the loop is seamless; the copy is hidden from assistive tech. */
export function AudienceMarquee() {
	return (
		<section className="audience-marquee" aria-label="Who we work with">
			<p>We work with</p>
			<div className="marquee">
				<div className="marquee-track">
					<ul>{audiences.map(a => <li key={a}>{a}</li>)}</ul>
					<ul aria-hidden="true">{audiences.map(a => <li key={a}>{a}</li>)}</ul>
				</div>
			</div>
		</section>
	);
}
