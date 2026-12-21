import { motion, useScroll, useTransform } from 'framer-motion';
import { ArrowDownRight, ArrowRight } from 'lucide-react';
import { useRef } from 'react';
import { MagneticButton } from './MagneticButton';

export function Hero() {
  const containerRef = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ['start start', 'end start'],
  });

  const imageY = useTransform(scrollYProgress, [0, 1], ['0%', '18%']);
  const imageScale = useTransform(scrollYProgress, [0, 1], [1.04, 1.14]);
  const textY = useTransform(scrollYProgress, [0, 1], ['0%', '22%']);
  const opacityFade = useTransform(scrollYProgress, [0, 0.75], [1, 0.15]);

  return (
    <section
      id="hero"
      ref={containerRef}
      className="relative min-h-screen w-full overflow-hidden flex items-end md:items-center bg-[#241039]"
    >
      {/* Parallax Editorial Image */}
      <motion.div
        style={{ y: imageY, scale: imageScale }}
        className="absolute inset-0 z-0"
      >
        <img
          src="/images/hero-editorial.jpg"
          alt="ÉLORA Haute Couture Campaign"
          className="w-full h-full object-cover object-[65%_18%] brightness-[0.86] contrast-[1.06]"
        />
        {/* Luxury deep purple & vignette overlays */}
        <div className="absolute inset-0 bg-gradient-to-r from-[#241039]/95 via-[#241039]/65 to-transparent" />
        <div className="absolute inset-0 bg-gradient-to-t from-[#241039] via-transparent to-[#241039]/45" />
      </motion.div>

      {/* Floating Bauhaus Gold Geometric Shapes */}
      <div className="pointer-events-none absolute inset-0 z-10 overflow-hidden">
        <motion.div
          animate={{
            y: [0, -18, 0],
            rotate: [0, 8, 0],
          }}
          transition={{ duration: 9, repeat: Infinity, ease: 'easeInOut' }}
          className="hidden md:block absolute top-[18%] right-[12%] w-40 h-40 rounded-full border border-[#D4AF37]/35"
        />
        <motion.div
          animate={{
            y: [0, 16, 0],
            rotate: [45, 55, 45],
          }}
          transition={{ duration: 11, repeat: Infinity, ease: 'easeInOut' }}
          className="hidden md:block absolute top-[26%] right-[18%] w-24 h-24 border border-[#F2DFA8]/25"
        />
        <motion.div
          animate={{ scale: [1, 1.15, 1], opacity: [0.35, 0.7, 0.35] }}
          transition={{ duration: 6, repeat: Infinity, ease: 'easeInOut' }}
          className="absolute bottom-[22%] right-[8%] w-3 h-3 rounded-full bg-[#D4AF37]"
        />
        {/* Architectural vertical gold hairline */}
        <motion.div
          initial={{ scaleY: 0 }}
          animate={{ scaleY: 1 }}
          transition={{ duration: 1.4, delay: 0.4, ease: [0.22, 1, 0.36, 1] }}
          className="hidden lg:block origin-top absolute top-24 right-[26%] w-[1px] h-64 bg-gradient-to-b from-[#D4AF37]/50 via-[#F2DFA8]/20 to-transparent"
        />
      </div>

      {/* Hero Editorial Content */}
      <motion.div
        style={{ y: textY, opacity: opacityFade }}
        className="relative z-20 max-w-7xl mx-auto w-full px-6 md:px-10 pt-32 pb-20 md:py-28"
      >
        <div className="max-w-2xl">
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="flex items-center gap-4 mb-6"
          >
            <span className="h-[1px] w-10 bg-[#D4AF37]" />
            <span className="text-[11px] uppercase tracking-[0.35em] text-[#F2DFA8]">
              Autumn / Winter Couture Edit
            </span>
          </motion.div>

          {/* Staggered Display Headline */}
          <h1 className="font-display text-4xl sm:text-6xl lg:text-7xl leading-[1.03] tracking-[0.04em] uppercase text-[#FFF9F0]">
            <motion.span
              initial={{ opacity: 0, y: 36 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.85, delay: 0.3, ease: [0.22, 1, 0.36, 1] }}
              className="block"
            >
              DRESS
            </motion.span>
            <motion.span
              initial={{ opacity: 0, y: 36 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.85, delay: 0.45, ease: [0.22, 1, 0.36, 1] }}
              className="block gold-shimmer-text"
            >
              BEYOND
            </motion.span>
            <motion.span
              initial={{ opacity: 0, y: 36 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.85, delay: 0.6, ease: [0.22, 1, 0.36, 1] }}
              className="block"
            >
              ORDINARY.
            </motion.span>
          </h1>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.78 }}
            className="mt-6 text-base md:text-lg text-[#FFF9F0]/80 font-light leading-relaxed max-w-lg"
          >
            Discover a world where tradition meets timeless elegance.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 22 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.92 }}
            className="mt-10 flex flex-wrap items-center gap-4 md:gap-5"
          >
            <MagneticButton href="#collections" variant="gold">
              Explore Collection
              <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
            </MagneticButton>
            <MagneticButton href="#about" variant="outline">
              Discover Our Story
              <ArrowDownRight className="w-4 h-4" />
            </MagneticButton>
          </motion.div>

          {/* Subtle Tagline */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 1, delay: 1.1 }}
            className="mt-14 pt-6 border-t border-[#D4AF37]/20 flex items-center justify-between max-w-md text-[11px] uppercase tracking-[0.26em] text-[#F2DFA8]/75"
          >
            <span>&ldquo;Elegance Is An Attitude.&rdquo;</span>
            <span>Est. Atelier</span>
          </motion.div>
        </div>
      </motion.div>
    </section>
  );
}
