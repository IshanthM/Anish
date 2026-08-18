import { useCalmMotion } from '../motion/useCalmMotion';

/**
 * Lets someone calm the site down without changing an OS setting — useful for
 * shared devices, and for anyone who finds scroll animation uncomfortable but
 * has never dug through system preferences.
 */
export function MotionToggle() {
  const { calm, toggle } = useCalmMotion();

  return (
    <button
      type="button"
      className="motion-toggle mono"
      onClick={toggle}
      aria-pressed={calm}
      title={calm ? 'Animations are off. Turn them on.' : 'Animations are on. Turn them off.'}
    >
      <span className="motion-toggle-dot" data-on={!calm} aria-hidden="true" />
      <span className="motion-toggle-text">
        Motion <strong>{calm ? 'off' : 'on'}</strong>
      </span>
    </button>
  );
}
