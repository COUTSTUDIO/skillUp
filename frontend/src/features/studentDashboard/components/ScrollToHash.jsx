import { useEffect } from 'react';
import { useLocation } from 'react-router-dom';

/**
 * ScrollToHash — scrolls to the element named by the URL hash after a router
 * navigation. Browsers do this for normal links, but not for the history
 * updates React Router makes, so "Back to courses" and the navbar tabs need it.
 * Renders nothing. The page's CSS (scroll-padding, smooth scrolling) applies.
 */
export default function ScrollToHash() {
  const { pathname, hash } = useLocation();

  useEffect(() => {
    if (!hash) return;
    document.getElementById(hash.slice(1))?.scrollIntoView();
  }, [pathname, hash]);

  return null;
}