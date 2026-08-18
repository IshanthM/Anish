import { motion } from 'framer-motion';
import { revealUp, stagger, VIEWPORT } from '../motion/variants';
import { useCalmMotion } from '../motion/useCalmMotion';

/**
 * In-view reveal, the workhorse of the reference site's scroll cascade.
 *
 * In calm mode this renders a plain element with no motion wrapper at all.
 * That is deliberate: the common failure with whileInView is that the
 * animation gets disabled but the initial opacity:0 is never cleared, so the
 * content silently disappears. Rendering plain markup makes that impossible.
 */
export function Reveal({ as = 'div', children, className, delay = 0, ...rest }) {
  const { calm } = useCalmMotion();
  const Tag = as;

  if (calm) {
    return (
      <Tag className={className} {...rest}>
        {children}
      </Tag>
    );
  }

  const MotionTag = motion[as] ?? motion.div;
  return (
    <MotionTag
      className={className}
      variants={revealUp}
      initial="hidden"
      whileInView="show"
      viewport={VIEWPORT}
      transition={{ delay }}
      {...rest}
    >
      {children}
    </MotionTag>
  );
}

/** Parent that cascades its <Reveal.Item> children. */
export function RevealGroup({ as = 'div', children, className, gap = 0.08, ...rest }) {
  const { calm } = useCalmMotion();
  const Tag = as;

  if (calm) {
    return (
      <Tag className={className} {...rest}>
        {children}
      </Tag>
    );
  }

  const MotionTag = motion[as] ?? motion.div;
  return (
    <MotionTag
      className={className}
      variants={stagger(gap)}
      initial="hidden"
      whileInView="show"
      viewport={VIEWPORT}
      {...rest}
    >
      {children}
    </MotionTag>
  );
}

export function RevealItem({ as = 'div', children, className, ...rest }) {
  const { calm } = useCalmMotion();
  const Tag = as;

  if (calm) {
    return (
      <Tag className={className} {...rest}>
        {children}
      </Tag>
    );
  }

  const MotionTag = motion[as] ?? motion.div;
  return (
    <MotionTag className={className} variants={revealUp} {...rest}>
      {children}
    </MotionTag>
  );
}
