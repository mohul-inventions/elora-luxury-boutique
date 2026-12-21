import { motion, useMotionValue, useSpring } from 'framer-motion';
import { useEffect, useState } from 'react';

export function CustomCursor() {
  const [enabled, setEnabled] = useState(false);
  const [hoveringInteractive, setHoveringInteractive] = useState(false);
  const [hoverLabel, setHoverLabel] = useState<string | null>(null);

  const cursorX = useMotionValue(-100);
  const cursorY = useMotionValue(-100);

  const springConfig = { damping: 28, stiffness: 360, mass: 0.4 };
  const smoothX = useSpring(cursorX, springConfig);
  const smoothY = useSpring(cursorY, springConfig);

  useEffect(() => {
    const isFinePointer = window.matchMedia('(pointer: fine)').matches;
    if (!isFinePointer) return;

    setEnabled(true);
    document.documentElement.classList.add('custom-cursor-active');

    const handleMove = (e: MouseEvent) => {
      cursorX.set(e.clientX);
      cursorY.set(e.clientY);

      const target = e.target as HTMLElement | null;
      if (!target) return;

      const interactive = target.closest('a, button, input, [data-cursor]');
      if (interactive) {
        setHoveringInteractive(true);
        const label = interactive.getAttribute('data-cursor');
        setHoverLabel(label);
      } else {
        setHoveringInteractive(false);
        setHoverLabel(null);
      }
    };

    window.addEventListener('mousemove', handleMove, { passive: true });
    return () => {
      window.removeEventListener('mousemove', handleMove);
      document.documentElement.classList.remove('custom-cursor-active');
    };
  }, [cursorX, cursorY]);

  if (!enabled) return null;

  return (
    <>
      {/* Outer gold ring */}
      <motion.div
        style={{
          x: smoothX,
          y: smoothY,
          translateX: '-50%',
          translateY: '-50%',
        }}
        animate={{
          width: hoverLabel ? 72 : hoveringInteractive ? 46 : 28,
          height: hoverLabel ? 72 : hoveringInteractive ? 46 : 28,
          borderColor: hoveringInteractive
            ? 'rgba(242, 223, 168, 0.95)'
            : 'rgba(212, 175, 55, 0.65)',
          backgroundColor: hoverLabel
            ? 'rgba(36, 16, 57, 0.78)'
            : hoveringInteractive
              ? 'rgba(212, 175, 55, 0.08)'
              : 'transparent',
        }}
        transition={{ type: 'spring', stiffness: 320, damping: 24 }}
        className="pointer-events-none fixed top-0 left-0 z-[999] rounded-full border flex items-center justify-center backdrop-blur-[1px]"
      >
        {hoverLabel && (
          <span className="text-[9px] uppercase tracking-[0.2em] text-[#F2DFA8] font-medium">
            {hoverLabel}
          </span>
        )}
      </motion.div>

      {/* Center gold dot */}
      <motion.div
        style={{
          x: cursorX,
          y: cursorY,
          translateX: '-50%',
          translateY: '-50%',
        }}
        animate={{
          scale: hoverLabel ? 0 : hoveringInteractive ? 0.5 : 1,
        }}
        className="pointer-events-none fixed top-0 left-0 z-[999] w-1.5 h-1.5 rounded-full bg-[#D4AF37]"
      />
    </>
  );
}
