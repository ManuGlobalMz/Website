import type { Route } from './+types/page';
import { seo } from '@/lib/seo';
import { pages, agencyName, spaImage } from '@/data/agency';
import { Services } from '@/components/home/services';
import { Portfolio } from '@/components/home/portfolio';
import { ContactForm } from '@/components/contact/contact-form';
import { PageContent } from '@/components/pages/page-content';
import { CallToAction } from '@/components/home/call-to-action';
import { DrawRule, LineMask, Reveal } from '@/components/motion-primitives';

export function loader({ params }: Route.LoaderArgs) {
	const page = params.page || '';

	if (!pages[page]) {
		throw new Response('Not found', { status: 404 });
	}

	return { page, content: pages[page] };
}

export function meta({ matches, location, loaderData }: Route.MetaArgs) {
	return seo(
		{ matches, location },
		{
			title: `${loaderData?.content.eyebrow || 'Not found'} | ${agencyName}`,
			description: loaderData?.content.intro || 'The requested page could not be found.',
			image: spaImage,
			jsonLd:
				loaderData?.page === 'services'
					? {
							'@context': 'https://schema.org',
							'@type': 'Service',
							name: 'Digital marketing for ministries, businesses and NGOs',
							provider: { '@type': 'Organization', name: agencyName },
							areaServed: 'Worldwide',
						}
					: undefined,
		},
	);
}

export default function Page({ loaderData }: Route.ComponentProps) {
	const { page, content } = loaderData;
	const [lead, ...more] = content.title.split(/(?<=\.)\s+/);
	const rest = more.join(' ');

	return (
		<main>
			<section className="page-intro">
				<div className="page-intro-inner" key={page}>
					<Reveal inView={false} y={12} duration={0.55}>
						<p className="eyebrow eyebrow--live">{content.eyebrow}</p>
					</Reveal>
					<h1>
						<LineMask delay={0.05} duration={0.82}>{lead}</LineMask>
						{rest && (
							<LineMask delay={0.16} duration={0.86}>
								<em>{rest}</em>
							</LineMask>
						)}
					</h1>
					<DrawRule light inView={false} delay={0.22} className="page-intro-rule" />
					<Reveal inView={false} delay={0.28} y={18} className="page-intro-foot">
						<p>{content.intro}</p>
					</Reveal>
				</div>
			</section>
			{page === 'services' ? (
				<Services detailed />
			) : page === 'portfolio' ? (
				<Portfolio />
			) : page === 'contact' ? (
				<ContactForm />
			) : (
				<PageContent page={page} />
			)}
			{!['contact', 'terms', 'privacy-policy'].includes(page) && <CallToAction />}
		</main>
	);
}
