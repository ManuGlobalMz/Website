import { Link, NavLink } from 'react-router';
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import { ArrowUpRight, ArrowRight, Menu, X } from 'lucide-react';
import { useDisclosure } from '@/hooks/use-disclosure';
import { agencyName } from '@/data/agency';

const navItems = ['Services', 'Portfolio', 'Pricing', 'About'];

// Critically damped spring: no overshoot for a menu that simply appears.
const sheetSpring = { type: 'spring', bounce: 0, duration: 0.35 } as const;

export function SiteHeader() {
	const menu = useDisclosure();
	const reduceMotion = useReducedMotion();
	// The sheet grows down from the header it belongs to and leaves the same way.
	const hidden = reduceMotion ? { opacity: 0 } : { opacity: 0, y: -8, scaleY: 0.96 };

	return (
		<header className="site-header">
			<Link className="wordmark" to="/" aria-label="Home">
				<span className="logo-mark"><ArrowUpRight /></span>
				<span>{agencyName}<span className="brand-dot">.</span></span>
			</Link>
			<nav className="desktop-nav" aria-label="Main navigation">
				{navItems.map(x => <NavLink key={x} to={`/${x.toLowerCase()}`}>{x}</NavLink>)}
			</nav>
			<Link className="button button--small header-cta" to="/contact"><span className="button-label">Book a free call</span><span className="button-ic"><ArrowRight/></span></Link>
			<button type="button" className="menu-toggle" {...menu.triggerProps} aria-label="Toggle navigation">
				{menu.isOpen ? <X size={22} /> : <Menu size={22} />}
			</button>
			<AnimatePresence>
				{menu.isOpen && (
					<motion.nav
						className="mobile-nav"
						{...menu.panelProps}
						aria-label="Mobile navigation"
						initial={hidden}
						animate={{ opacity: 1, y: 0, scaleY: 1 }}
						exit={hidden}
						transition={sheetSpring}
					>
						{[...navItems, 'Contact'].map(x => <Link key={x} to={`/${x.toLowerCase()}`}>{x}</Link>)}
					</motion.nav>
				)}
			</AnimatePresence>
		</header>
	);
}
