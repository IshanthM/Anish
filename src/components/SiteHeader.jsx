import { motion } from 'framer-motion';
import { ROUTES } from '../router';
import { MotionToggle } from './MotionToggle';
import { useCalmMotion } from '../motion/useCalmMotion';

export function SiteHeader({ route }) {
  const { calm } = useCalmMotion();

  return (
    <motion.header
      className="site-header"
      initial={calm ? false : { y: -24, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
    >
      <div className="shell header-inner">
        <a className="brand" href="#home">
          <span className="brand-mark" aria-hidden="true">
            <svg viewBox="0 0 40 40" focusable="false">
              <rect x="1.5" y="1.5" width="37" height="37" rx="8" fill="none" stroke="currentColor" strokeWidth="2.5" />
              <circle cx="14" cy="17" r="2.4" fill="currentColor" />
              <circle cx="26" cy="17" r="2.4" fill="currentColor" />
              <path d="M13 25c3.2 3.2 10.8 3.2 14 0" stroke="currentColor" strokeWidth="2.5" fill="none" strokeLinecap="round" />
            </svg>
          </span>
          <span className="brand-name">For Fun FC</span>
        </a>

        <nav className="site-nav" aria-label="Main">
          <ul>
            {Object.entries(ROUTES).map(([key, label]) => (
              <li key={key}>
                <a
                  href={`#${key}`}
                  className="mono"
                  aria-current={route === key ? 'page' : undefined}
                >
                  {label}
                </a>
              </li>
            ))}
          </ul>
        </nav>

        <div className="header-tools">
          <MotionToggle />
          <a className="btn btn-solid btn-sm header-cta" href="#contact">
            <span className="btn-label">Say hello</span>
          </a>
        </div>
      </div>
    </motion.header>
  );
}
