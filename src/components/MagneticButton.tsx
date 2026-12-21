import { motion, useMotionValue, useSpring } from 'framer-motion';
import { type ReactNode, useRef } from 'react';

interface MagneticButtonProps {
  children: ReactNode;
  onClick?: () => void;
  href?: string;
  variant?: 'gold' | 'outline' | 'subtle';
  className?: string;
  type?: 'button' | 'submit';
  ariaLabel?: string;
}

export function MagneticButton({
  children,
  onClick,
  href,
  variant = 'gold',
  className = '',
  type = 'button',
  ariaLabel,
}: MagneticButtonProps) {
  const ref = useRef<HTMLDivElement>(null);
  const x = useMotionValue(0);
  const y = useMotionValue(0);

  const springX = useSpring(x, { stiffness: 260, damping: 18 });
  const springY = useSpring(y, { stiffness: 260, damping: 18 });

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (!ref.current) return;
    const rect = ref.current.getBoundingClientRect();
    const offsetX = e.clientX - (rect.left + rect.width / 2);
    const offsetY = e.clientY - (rect.top + rect.height / 2);
    x.set(offsetX * 0.22);
    y.set(offsetY * 0.22);
  };

  const handleMouseLeave = () => {
    x.set(0);
    y.set(0);
  };

  const baseStyles =
    'group relative inline-flex items-center justify-center gap-2.5 px-7 py-3.5 text-xs uppercase tracking-[0.22em] font-medium transition-all duration-300 overflow-hidden';

  const variantStyles = {
    gold: 'bg-gradient-to-r from-[#D4AF37] via-[#F2DFA8] to-[#D4AF37] text-[#241039] hover:shadow-[0_0_28px_rgba(212,175,55,0.45)]',
    outline:
      'border border-[#D4AF37]/70 text-[#F2DFA8] hover:border-[#F2DFA8] hover:bg-[#D4AF37]/10',
    subtle:
      'border border-[#FFF9F0]/25 text-[#FFF9F0] hover:border-[#D4AF37] hover:text-[#F2DFA8]',
  };

  const content = (
    <>
      <span className="relative z-10 flex items-center gap-2.5">{children}</span>
      {variant === 'gold' && (
        <span className="absolute inset-0 -translate-x-full group-hover:translate-x-full transition-transform duration-700 bg-gradient-to-r from-transparent via-white/35 to-transparent" />
      )}
    </>
  );

  return (
    <motion.div
      ref={ref}
      style={{ x: springX, y: springY }}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      className="inline-block"
    >
      {href ? (
        <a
          href={href}
          aria-label={ariaLabel}
          className={`${baseStyles} ${variantStyles[variant]} ${className}`}
        >
          {content}
        </a>
      ) : (
        <button
          type={type}
          onClick={onClick}
          aria-label={ariaLabel}
          className={`${baseStyles} ${variantStyles[variant]} ${className}`}
        >
          {content}
        </button>
      )}
    </motion.div>
  );
}
