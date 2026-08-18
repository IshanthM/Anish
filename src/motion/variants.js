/**
 * Shared Framer Motion variants.
 *
 * Every "hidden" state animates TO a fully visible state, and nothing is ever
 * left at opacity 0 permanently — components that use these fall back to plain
 * markup in calm mode rather than relying on an animation to reveal content.
 */

export const EASE = [0.16, 1, 0.3, 1];

export const revealUp = {
  hidden: { opacity: 0, y: 28 },
  show: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.75, ease: EASE },
  },
};

export const revealFade = {
  hidden: { opacity: 0 },
  show: { opacity: 1, transition: { duration: 0.7, ease: EASE } },
};

/** Parent that cascades its children, like the reference's staggered reveals. */
export const stagger = (staggerChildren = 0.08, delayChildren = 0) => ({
  hidden: {},
  show: { transition: { staggerChildren, delayChildren } },
});

/**
 * Page-to-page transition for the routed <main>.
 *
 * Entrance only — there is deliberately no `exit`. Exit animations require
 * <AnimatePresence mode="wait">, which blocks the incoming page until the
 * outgoing one reports completion, and a report that never arrives wedges the
 * router permanently. See the comment in App.jsx.
 */
export const pageTransition = {
  initial: { opacity: 0, y: 16 },
  animate: { opacity: 1, y: 0, transition: { duration: 0.5, ease: EASE } },
};

/** Default viewport config: fire once, a third of the way in. */
export const VIEWPORT = { once: true, amount: 0.25 };
