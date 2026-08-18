import { useEffect, useRef } from 'react';
import { motion, MotionConfig } from 'framer-motion';
import { useHashRoute, ROUTES } from './router';
import { useCalmMotion } from './motion/useCalmMotion';
import { pageTransition } from './motion/variants';
import { SiteHeader } from './components/SiteHeader';
import { Footer } from './components/Footer';
import { Home } from './pages/Home';
import { Volunteering } from './pages/Volunteering';
import { Contact } from './pages/Contact';

const PAGES = { home: Home, volunteering: Volunteering, contact: Contact };

/**
 * Moves focus to the new page's heading and announces the change.
 *
 * This lives in a component that mounts WITH the page rather than in an effect
 * on App. With <AnimatePresence mode="wait"> the route changes while the old
 * page is still animating out, so an effect on App runs before the new heading
 * exists and focus silently falls back to <body>. Mounting with the page
 * guarantees the heading is in the DOM when we reach for it.
 */
function PageShell({ route, shouldFocus, statusRef, calm, children }) {
  const ref = useRef(null);

  useEffect(() => {
    if (!shouldFocus) return;              // never steal focus on first paint
    const heading = ref.current?.querySelector('h1');
    if (heading) heading.focus({ preventScroll: true });
    window.scrollTo({ top: 0, behavior: calm ? 'auto' : 'smooth' });
    if (statusRef.current) statusRef.current.textContent = `${ROUTES[route]} page`;
    // Runs once per page mount — exactly one focus move per navigation.
     
  }, []);

  return <div ref={ref}>{children}</div>;
}

export default function App() {
  const { route, navigate, userNavigated } = useHashRoute();
  const { calm } = useCalmMotion();
  const mainRef = useRef(null);
  const statusRef = useRef(null);
  const Page = PAGES[route];

  /* Placeholder links must not navigate, and must say so rather than
     silently doing nothing. */
  useEffect(() => {
    const onClick = (e) => {
      const ph = e.target.closest?.('[data-placeholder]');
      if (!ph) return;
      e.preventDefault();
      if (statusRef.current) {
        const label = ph.textContent.replace(/placeholder/i, '').trim();
        statusRef.current.textContent =
          `This is a placeholder. Sign-up for ${label} is not available yet — please use the contact page.`;
      }
    };
    document.addEventListener('click', onClick);
    return () => document.removeEventListener('click', onClick);
  }, []);

  return (
    <MotionConfig reducedMotion={calm ? 'always' : 'user'}>
      <a className="skip-link" href="#main">Skip to main content</a>

      <SiteHeader route={route} />

      <p ref={statusRef} className="visually-hidden" role="status" aria-live="polite" />

      {/* Entrance-only page transition, deliberately without <AnimatePresence>.
          With mode="wait" the incoming page cannot mount until the outgoing
          one's exit animation reports completion — and when that report never
          arrives the router wedges permanently: the URL and title update but
          the old page stays on screen forever, for every subsequent navigation.
          Trading a ~0.28s exit fade for a swap that cannot deadlock is the
          right side of that bargain. React replaces the keyed subtree
          immediately and the new page animates in. */}
      <main id="main" ref={mainRef} tabIndex={-1}>
        <motion.div
          key={route}
          initial={calm ? false : pageTransition.initial}
          animate={pageTransition.animate}
        >
          <PageShell route={route} shouldFocus={userNavigated} statusRef={statusRef} calm={calm}>
            <Page navigate={navigate} />
          </PageShell>
        </motion.div>
      </main>

      <Footer />
    </MotionConfig>
  );
}
