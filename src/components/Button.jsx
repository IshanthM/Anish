import { motion } from 'framer-motion';
import { useCalmMotion } from '../motion/useCalmMotion';

/**
 * Buttons and links share one shape. Links that navigate stay <a>; actions
 * (like Back) stay <button>, so keyboard and assistive-tech semantics are
 * correct either way.
 */
export function Button({
  as = 'a',
  variant = 'solid',
  children,
  className = '',
  ...rest
}) {
  const { calm } = useCalmMotion();
  const cls = `btn btn-${variant} ${className}`.trim();

  const hover = calm ? undefined : { y: -2 };
  const tap = calm ? undefined : { y: 0 };

  if (as === 'button') {
    return (
      <motion.button type="button" className={cls} whileHover={hover} whileTap={tap} {...rest}>
        <span className="btn-label">{children}</span>
      </motion.button>
    );
  }

  return (
    <motion.a className={cls} whileHover={hover} whileTap={tap} {...rest}>
      <span className="btn-label">{children}</span>
    </motion.a>
  );
}

export function Chip({ children, className = '' }) {
  return <span className={`chip mono ${className}`.trim()}>{children}</span>;
}
