import { useEffect, useLayoutEffect } from 'react';
import { useLocation } from 'react-router-dom';

if (typeof window !== 'undefined' && 'scrollRestoration' in window.history) {
  window.history.scrollRestoration = 'manual';
}

function ScrollToTop() {
  const { pathname } = useLocation();

  useEffect(() => {
    if ('scrollRestoration' in window.history) {
      window.history.scrollRestoration = 'manual';
    }

    const handlePageShow = (event) => {
      if (event.persisted) {
        window.scrollTo({ top: 0, left: 0, behavior: 'instant' });
      }
    };

    window.addEventListener('pageshow', handlePageShow);
    return () => {
      window.removeEventListener('pageshow', handlePageShow);
    };
  }, []);

  useLayoutEffect(() => {
    const root = document.documentElement;
    root.style.scrollSnapType = 'none';
    window.scrollTo({ top: 0, left: 0, behavior: 'instant' });
    root.scrollTop = 0;

    const rafId = window.requestAnimationFrame(() => {
      window.scrollTo({ top: 0, left: 0, behavior: 'instant' });
      root.style.removeProperty('scroll-snap-type');
    });

    return () => {
      window.cancelAnimationFrame(rafId);
      root.style.removeProperty('scroll-snap-type');
    };
  }, [pathname]);

  return null;
}

export default ScrollToTop;
