import { useRef } from 'react';
import {
	motion,
	useAnimationFrame,
	useMotionValue,
	useReducedMotion,
	useScroll,
	useSpring,
	useTransform,
	useVelocity,
} from 'framer-motion';

const audiences = [
	'Ministries & churches',
	'NGOs & nonprofits',
	'Small businesses',
	'Local services',
];

function wrapRange(min: number, max: number, value: number) {
	const span = max - min;

	return ((((value - min) % span) + span) % span) + min;
}

/**
 * "We work with" band. Glides continuously and subtly accelerates/reverses in
 * response to page scroll velocity. Three copies keep one exact -33.3333% loop
 * wider than ultra-wide viewports; extra copies are hidden from assistive tech.
 */
export function AudienceMarquee() {
	const reduceMotion = useReducedMotion();
	const baseX = useMotionValue(0);
	const hoveredRef = useRef(false);
	const directionRef = useRef(-1);

	const { scrollY } = useScroll();
	const scrollVelocity = useVelocity(scrollY);
	const smoothVelocity = useSpring(scrollVelocity, { damping: 50, stiffness: 360 });
	const velocityFactor = useTransform(smoothVelocity, [0, 1000], [0, 3.2], { clamp: false });

	useAnimationFrame((_, delta) => {
		if (reduceMotion) {
			return;
		}

		const hoverScale = hoveredRef.current ? 0.28 : 1;
		const baseSpeed = 2.6 * hoverScale;
		const vf = velocityFactor.get();

		if (vf < -0.05) {
			directionRef.current = 1;
		} else if (vf > 0.05) {
			directionRef.current = -1;
		}

		let moveBy = directionRef.current * baseSpeed * (delta / 1000);
		moveBy += directionRef.current * moveBy * Math.min(Math.abs(vf), 4);

		baseX.set(wrapRange(-33.3333, 0, baseX.get() + moveBy));
	});

	const x = useTransform(baseX, v => `${v}%`);

	return (
		<section
			className="audience-marquee"
			aria-label="Who we work with"
			onMouseEnter={() => {
				hoveredRef.current = true;
			}}
			onMouseLeave={() => {
				hoveredRef.current = false;
			}}
		>
			<p>We work with</p>
			<div className="marquee">
				<motion.div className="marquee-track" style={{ x }}>
					<ul>{audiences.map(a => <li key={a}>{a}</li>)}</ul>
					<ul aria-hidden="true">{audiences.map(a => <li key={a}>{a}</li>)}</ul>
					<ul aria-hidden="true">{audiences.map(a => <li key={a}>{a}</li>)}</ul>
				</motion.div>
			</div>
		</section>
	);
}
