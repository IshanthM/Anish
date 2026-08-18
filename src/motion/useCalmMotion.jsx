import {
  createContext,
  useContext,
  useEffect,
  useState,
  useCallback,
  useMemo,
} from 'react';

/**
 * One source of truth for "should this site move?".
 *
 * Calm is on when EITHER the OS asks for reduced motion OR the visitor has
 * flipped the on-page toggle. The toggle is stored so the choice survives
 * reloads, and an explicit stored choice wins over the OS default in both
 * directions (someone can opt back into motion if they want it).
 *
 * This MUST be shared state in a context, not a per-component hook. Every
 * component that animates asks the same question, and if each one held its own
 * useState the toggle would only ever update the toggle button itself — the
 * pinned section would stay pinned and reveal-on-scroll elements would sit at
 * opacity 0 forever. One provider, one value, everybody re-renders together.
 *
 * This matters more than usual here: the site is for disabled people, and
 * scroll-pinned sections are a known vestibular trigger.
 */
const KEY = 'forfunfc:motion';
const QUERY = '(prefers-reduced-motion: reduce)';

const MotionPreferenceContext = createContext(null);

function readStored() {
  try {
    const v = localStorage.getItem(KEY);
    return v === 'calm' ? true : v === 'full' ? false : null;
  } catch {
    return null;
  }
}

function systemPrefersCalm() {
  return typeof window !== 'undefined' && window.matchMedia(QUERY).matches;
}

export function MotionPreferenceProvider({ children }) {
  const [stored, setStored] = useState(readStored);
  const [systemCalm, setSystemCalm] = useState(systemPrefersCalm);

  useEffect(() => {
    const mq = window.matchMedia(QUERY);
    const onChange = (e) => setSystemCalm(e.matches);
    mq.addEventListener('change', onChange);
    return () => mq.removeEventListener('change', onChange);
  }, []);

  const calm = stored === null ? systemCalm : stored;

  // Expose it to CSS so stylesheet rules can respond to the toggle too.
  useEffect(() => {
    document.documentElement.dataset.calm = String(calm);
  }, [calm]);

  const toggle = useCallback(() => {
    setStored((prev) => {
      const next = !(prev === null ? systemPrefersCalm() : prev);
      try {
        localStorage.setItem(KEY, next ? 'calm' : 'full');
      } catch {
        /* storage blocked — the toggle still works for this session */
      }
      return next;
    });
  }, []);

  const value = useMemo(
    () => ({ calm, toggle, isExplicit: stored !== null }),
    [calm, toggle, stored]
  );

  return (
    <MotionPreferenceContext.Provider value={value}>
      {children}
    </MotionPreferenceContext.Provider>
  );
}

export function useCalmMotion() {
  const ctx = useContext(MotionPreferenceContext);
  if (!ctx) {
    throw new Error('useCalmMotion must be used inside <MotionPreferenceProvider>');
  }
  return ctx;
}
