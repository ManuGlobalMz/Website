import { Link, NavLink } from 'react-router';
import { AnimatePresence, motion, useReducedMotion, useScroll, useSpring } from 'framer-motion';
import { ArrowUpRight, Mail } from 'lucide-react';
import { useDisclosure } from '@/hooks/use-disclosure';
import { agencyName, contactEmail } from '@/data/agency';
import { mailtoHref } from '@/lib/contact-links';
import { STUDIO_EASE } from '@/components/motion-primitives';

const navItems = [
	{ label: 'Services', to: '/services' },
	{ label: 'Portfolio', to: '/portfolio' },
	{ label: 'Pricing', to: '/pricing' },
	{ label: 'About', to: '/about' },
];

const sheetSpring = { type: 'spring', bounce: 0, duration: 0.34 } as const;

export function SiteHeader() {
	const menu = useDisclosure({ lockScroll: true });
	const reduceMotion = useReducedMotion();
	const hidden = reduceMotion ? { opacity: 0 } : { opacity: 0, y: -12 };
	const { scrollYProgress } = useScroll();
	const smoothProgress = useSpring(scrollYProgress, {
		stiffness: 240,
		damping: 34,
		mass: 0.2,
	});

	return (
		<header className="site-header">
			<div className="site-header-inner">
				<Link className="wordmark" to="/" aria-label={`${agencyName} home`}>
					<img
						className="logo-img"
						src="/brand/manu-global-logo-on-dark-transparent.svg"
						alt={agencyName}
						width="482"
						height="132"
					/>
				</Link>

				<div className="header-meta" aria-hidden="true">
					<span>Ads · Creative · Web · Video</span>
					<small>Working internationally</small>
				</div>

				<nav className="desktop-nav" aria-label="Main navigation">
					{navItems.map((item, i) => (
						<NavLink className="nav-cell" key={item.to} to={item.to}>
							<span className="nav-idx">0{i + 1}</span>
							<span className="nav-label">{item.label}</span>
						</NavLink>
					))}
				</nav>

				<Link className="header-cta" to="/contact">
					<span className="header-cta-copy">
						<small>Free strategy call</small>
						<strong>Book a call</strong>
					</span>
					<ArrowUpRight className="header-cta-arrow" size={18} strokeWidth={2} aria-hidden="true" />
				</Link>

				<button
					type="button"
					className="menu-toggle"
					{...menu.triggerProps}
					aria-label={menu.isOpen ? 'Close navigation menu' : 'Open navigation menu'}
				>
					<span className="menu-toggle-label">{menu.isOpen ? 'Close' : 'Menu'}</span>
					<span className="menu-bars" data-open={menu.isOpen || undefined} aria-hidden="true">
						<span />
						<span />
					</span>
				</button>
			</div>

			<motion.span
				aria-hidden="true"
				className="header-progress"
				style={{ scaleX: smoothProgress }}
			/>

			<AnimatePresence>
				{menu.isOpen && (
					<motion.nav
						className="mobile-nav"
						{...menu.panelProps}
						aria-label="Mobile navigation"
						initial={hidden}
						animate={{ opacity: 1, y: 0 }}
						exit={hidden}
						transition={sheetSpring}
					>
						<ol className="mobile-nav-list">
							{navItems.map((item, i) => (
								<motion.li
									key={item.to}
									initial={reduceMotion ? { opacity: 0 } : { opacity: 0, y: 18 }}
									animate={{ opacity: 1, y: 0 }}
									transition={{ duration: 0.45, delay: 0.05 + i * 0.05, ease: STUDIO_EASE }}
								>
									<NavLink className="mobile-nav-link" to={item.to}>
										<span className="mobile-nav-idx">0{i + 1}</span>
										<span className="mobile-nav-label">{item.label}</span>
										<ArrowUpRight size={20} strokeWidth={1.75} aria-hidden="true" />
									</NavLink>
								</motion.li>
							))}
						</ol>

						<motion.div
							className="mobile-nav-foot"
							initial={reduceMotion ? { opacity: 0 } : { opacity: 0, y: 16 }}
							animate={{ opacity: 1, y: 0 }}
							transition={{ duration: 0.5, delay: 0.24, ease: STUDIO_EASE }}
						>
							<Link className="mobile-nav-cta" to="/contact">
								<span>
									<small>Free strategy call</small>
									<strong>Book a call</strong>
								</span>
								<ArrowUpRight size={20} strokeWidth={2} aria-hidden="true" />
							</Link>
							<a className="mobile-nav-email" href={mailtoHref({ email: contactEmail })}>
								<Mail size={15} />
								{contactEmail}
							</a>
						</motion.div>
					</motion.nav>
				)}
			</AnimatePresence>
		</header>
	);
}
