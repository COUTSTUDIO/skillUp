import { useEffect, useLayoutEffect, useRef, useState } from 'react';

/**
 * Reveal — fades a section opening in once, the first time it is scrolled to.
 *
 * The hiding class is applied by JavaScript rather than sitting in the markup,
 * so the content is visible by default. If scripts fail, IntersectionObserver
 * is unavailable, or the user prefers reduced motion, nothing is ever hidden.
 * Arming happens in a layout effect, before paint, so there is no flash of
 * content appearing and then disappearing.
 *
 * Used on section openings only. Applying it to every card produces the
 * scattered animation that makes a page feel busy rather than composed.
 */
export default function Reveal({ as: Tag = 'div', delay = 0, className = '', children }) {
  const ref = useRef(null);
  // `armed` means "this element is allowed to start hidden".
  const [armed, setArmed] = useState(false);
  const [visible, setVisible] = useState(false);

  useLayoutEffect(() => {
    const node = ref.current;
    if (!node) return;

    if (
      typeof IntersectionObserver === 'undefined' ||
      window.matchMedia('(prefers-reduced-motion: reduce)').matches
    ) {
      return;
    }

    // Only elements below the fold are worth animating in. Anything already
    // on screen stays as it is, which avoids animating the first viewport.
    const rect = node.getBoundingClientRect();
    if (rect.top >= window.innerHeight) {
      setArmed(true);
    }
  }, []);

  useEffect(() => {
    const node = ref.current;
    if (!armed || !node) return undefined;

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setVisible(true);
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0, rootMargin: '0px 0px -10% 0px' },
    );

    observer.observe(node);
    return () => observer.disconnect();
  }, [armed]);

  return (
    <Tag
      ref={ref}
      data-visible={armed && !visible ? 'false' : 'true'}
      style={delay ? { transitionDelay: `${delay}ms` } : undefined}
      className={`${armed ? 'reveal' : ''} ${className}`.trim()}
    >
      {children}
    </Tag>
  );
}
