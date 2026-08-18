import { useId, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { useCalmMotion } from '../motion/useCalmMotion';

/**
 * FAQ accordion. Native buttons + aria-expanded + a labelled region, so it is
 * fully operable from the keyboard and announced correctly. The height
 * animation is decorative only — the open/closed state is real DOM presence.
 */
export function Accordion({ items }) {
  const [open, setOpen] = useState(null);
  const baseId = useId();
  const { calm } = useCalmMotion();

  return (
    <div className="accordion">
      {items.map((item, i) => {
        const isOpen = open === i;
        const btnId = `${baseId}-btn-${i}`;
        const panelId = `${baseId}-panel-${i}`;

        return (
          <div className="accordion-row" key={item.q} data-open={isOpen}>
            <h3 className="accordion-h">
              <button
                type="button"
                id={btnId}
                className="accordion-trigger"
                aria-expanded={isOpen}
                aria-controls={panelId}
                onClick={() => setOpen(isOpen ? null : i)}
              >
                <span className="accordion-num mono">
                  {String(i + 1).padStart(2, '0')}
                </span>
                <span className="accordion-q">{item.q}</span>
                <span className="accordion-icon" aria-hidden="true">
                  <span />
                  <span />
                </span>
              </button>
            </h3>

            <AnimatePresence initial={false}>
              {isOpen && (
                <motion.div
                  id={panelId}
                  role="region"
                  aria-labelledby={btnId}
                  className="accordion-panel"
                  initial={calm ? false : { height: 0, opacity: 0 }}
                  animate={{ height: 'auto', opacity: 1 }}
                  exit={calm ? { height: 0, opacity: 0 } : { height: 0, opacity: 0 }}
                  transition={
                    calm
                      ? { duration: 0 }
                      : { height: { duration: 0.42, ease: [0.16, 1, 0.3, 1] }, opacity: { duration: 0.28 } }
                  }
                  style={{ overflow: 'hidden' }}
                >
                  <div className="accordion-body">{item.a}</div>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        );
      })}
    </div>
  );
}
