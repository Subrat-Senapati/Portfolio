import { useEffect, useMemo, useState } from 'react';
import { motion as Motion, useMotionValue, useSpring } from 'framer-motion';

const CLICKABLE_SELECTOR =
  'a, button, [role="button"], input, textarea, select, .project-card, .glass-card';

export default function CustomCursor() {
  const [isHovering, setIsHovering] = useState(false);
  const [isPointerReady, setIsPointerReady] = useState(false);
  const [enabled, setEnabled] = useState(false);

  const x = useMotionValue(-100);
  const y = useMotionValue(-100);
  const smoothX = useSpring(x, { stiffness: 380, damping: 32, mass: 0.35 });
  const smoothY = useSpring(y, { stiffness: 380, damping: 32, mass: 0.35 });

  useEffect(() => {
    const shouldEnable = () => {
      const coarse = window.matchMedia('(pointer: coarse)').matches;
      const smallScreen = window.innerWidth < 1024;
      return !coarse && !smallScreen;
    };

    const sync = () => setEnabled(shouldEnable());
    sync();
    window.addEventListener('resize', sync);
    return () => window.removeEventListener('resize', sync);
  }, []);

  useEffect(() => {
    if (!enabled) {
      document.body.classList.remove('custom-cursor-enabled');
      return;
    }

    document.body.classList.add('custom-cursor-enabled');

    const onMove = (e) => {
      x.set(e.clientX);
      y.set(e.clientY);
      if (!isPointerReady) setIsPointerReady(true);
    };

    const onOver = (e) => {
      const target = e.target;
      if (!(target instanceof Element)) return;
      setIsHovering(Boolean(target.closest(CLICKABLE_SELECTOR)));
    };

    const onOut = () => setIsHovering(false);

    window.addEventListener('mousemove', onMove, { passive: true });
    window.addEventListener('mouseover', onOver, { passive: true });
    window.addEventListener('mouseout', onOut, { passive: true });

    return () => {
      document.body.classList.remove('custom-cursor-enabled');
      window.removeEventListener('mousemove', onMove);
      window.removeEventListener('mouseover', onOver);
      window.removeEventListener('mouseout', onOut);
    };
  }, [enabled, isPointerReady, x, y]);

  const outerSize = useMemo(() => (isHovering ? 54 : 30), [isHovering]);
  const innerScale = useMemo(() => (isHovering ? 1.5 : 1), [isHovering]);

  if (!enabled) return null;

  return (
    <>
      <Motion.div
        className={`cursor-ring ${isPointerReady ? 'visible' : ''} ${isHovering ? 'hover' : ''}`}
        style={{ x: smoothX, y: smoothY }}
        animate={{ width: outerSize, height: outerSize }}
        transition={{ type: 'spring', stiffness: 320, damping: 25 }}
      />
      <Motion.div
        className={`cursor-dot ${isPointerReady ? 'visible' : ''}`}
        style={{ x: smoothX, y: smoothY }}
        animate={{ scale: innerScale }}
        transition={{ type: 'spring', stiffness: 420, damping: 28 }}
      />
    </>
  );
}

