import { useEffect, useState, useCallback } from 'react';

/**
 * Three sections behave like three pages. Ported from the vanilla build in
 * legacy/app.js, whose behaviour was verified end-to-end: focus moves to the
 * new page's heading, the change is announced politely, aria-current tracks the
 * active link, the document title updates, and the browser's own back/forward
 * buttons work because the routes are real URL fragments.
 */
export const ROUTES = {
  home: 'Home',
  volunteering: 'Volunteering',
  contact: 'Contact',
};
export const DEFAULT_ROUTE = 'home';

export function routeFromHash() {
  const key = (window.location.hash || '').replace(/^#\/?/, '');
  return Object.prototype.hasOwnProperty.call(ROUTES, key) ? key : DEFAULT_ROUTE;
}

export function useHashRoute() {
  const [route, setRoute] = useState(routeFromHash);
  // Tracks whether the change came from a user action, so we don't steal focus
  // on first paint.
  const [userNavigated, setUserNavigated] = useState(false);

  useEffect(() => {
    const onHashChange = () => {
      setUserNavigated(true);
      setRoute(routeFromHash());
    };
    window.addEventListener('hashchange', onHashChange);
    return () => window.removeEventListener('hashchange', onHashChange);
  }, []);

  useEffect(() => {
    document.title =
      (route === DEFAULT_ROUTE ? '' : `${ROUTES[route]} — `) +
      'For Fun FC — a welcoming community for disabled people';
  }, [route]);

  const navigate = useCallback(
    (next) => {
      if (routeFromHash() === next) {
        // Same route: still re-announce and re-focus so the action isn't silent.
        setUserNavigated(true);
        setRoute(next);
        window.dispatchEvent(new Event('forfunfc:refocus'));
      } else {
        window.location.hash = `#${next}`;
      }
    },
    []
  );

  return { route, navigate, userNavigated };
}
