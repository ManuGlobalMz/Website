import type { ReactNode } from 'react';
import { motion } from 'framer-motion';

export const STUDIO_EASE = [0.22, 1, 0.36, 1] as const;
export const VIEWPORT_ONCE = { once: true, margin: '-64px' } as const;

type LineMaskProps = {
	children: ReactNode;
	delay?: number;
	duration?: number;
	inView?: boolean;
	className?: string;
};

/**
 * Architectural masked line reveal: text rises cleanly from behind a baseline mask
 * with extra descender/italic clearance so serif swashes are never clipped.
 */
export function LineMask({
	children,
	delay = 0,
	duration = 0.82,
	inView = false,
	className,
}: LineMaskProps) {
	const target = { y: '0%', opacity: 1 };
	const transition = { duration, delay, ease: STUDIO_EASE };

	return (
		<span className={className ? `line-mask ${className}` : 'line-mask'}>
			<motion.span
				className="line-mask-inner"
				initial={{ y: '108%', opacity: 0 }}
				{...(inView
					? { whileInView: target, viewport: VIEWPORT_ONCE }
					: { animate: target })}
				transition={transition}
			>
				{children}
			</motion.span>
		</span>
	);
}

type RevealProps = {
	children: ReactNode;
	delay?: number;
	duration?: number;
	y?: number;
	inView?: boolean;
	className?: string;
};

/**
 * Smooth editorial block reveal using GPU-only transform + opacity.
 */
export function Reveal({
	children,
	delay = 0,
	duration = 0.72,
	y = 26,
	inView = true,
	className,
}: RevealProps) {
	const target = { opacity: 1, y: 0 };
	const transition = { duration, delay, ease: STUDIO_EASE };

	return (
		<motion.div
			className={className}
			initial={{ opacity: 0, y }}
			{...(inView
				? { whileInView: target, viewport: VIEWPORT_ONCE }
				: { animate: target })}
			transition={transition}
		>
			{children}
		</motion.div>
	);
}

type DrawRuleProps = {
	delay?: number;
	inView?: boolean;
	light?: boolean;
	className?: string;
};

/**
 * Self-drawing 1px architectural hairline rule that sweeps from left to right.
 */
export function DrawRule({
	delay = 0,
	inView = true,
	light = false,
	className,
}: DrawRuleProps) {
	const target = { scaleX: 1, opacity: 1 };
	const baseClass = light ? 'draw-rule draw-rule--light' : 'draw-rule';

	return (
		<motion.div
			aria-hidden="true"
			className={className ? `${baseClass} ${className}` : baseClass}
			initial={{ scaleX: 0, opacity: 0.4 }}
			{...(inView
				? { whileInView: target, viewport: VIEWPORT_ONCE }
				: { animate: target })}
			transition={{ duration: 0.95, delay, ease: STUDIO_EASE }}
		/>
	);
}
