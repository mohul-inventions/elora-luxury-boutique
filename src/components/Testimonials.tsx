import { AnimatePresence, motion } from 'framer-motion';
import { ArrowLeft, ArrowRight, Star } from 'lucide-react';
import { useState } from 'react';
import { TESTIMONIALS } from '../data/boutiqueData';

export function Testimonials() {
  const [index, setIndex] = useState(0);

  const prev = () => setIndex((i) => (i - 1 + TESTIMONIALS.length) % TESTIMONIALS.length);
  const next = () => setIndex((i) => (i + 1) % TESTIMONIALS.length);

  const current = TESTIMONIALS[index];

  return (
    <section className="relative py-24 md:py-32 bg-[#FFF9F0] text-[#241039] border-t border-[#D4AF37]/25 overflow-hidden">
      {/* Decorative Bauhaus arc */}
      <div className="pointer-events-none absolute top-0 left-1/2 -translate-x-1/2 w-[560px] h-[280px] rounded-b-full border-b border-x border-[#D4AF37]/25" />

      <div className="max-w-4xl mx-auto px-6 md:px-10 text-center relative z-10">
        <div className="flex items-center justify-center gap-3 mb-5">
          <span className="h-[1px] w-8 bg-[#D4AF37]" />
          <span className="text-[11px] uppercase tracking-[0.34em] text-[#32144F]">
            Patronage &amp; Acclaim
          </span>
          <span className="h-[1px] w-8 bg-[#D4AF37]" />
        </div>

        <h2 className="font-display text-3xl md:text-4xl uppercase tracking-[0.06em] text-[#241039]">
          Words From Our Patrons
        </h2>

        {/* Slider Content */}
        <div className="mt-12 min-h-[240px] flex flex-col justify-center">
          <AnimatePresence mode="wait">
            <motion.div
              key={current.id}
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -16 }}
              transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
            >
              {/* Gold Stars */}
              <div className="flex items-center justify-center gap-1.5 mb-7">
                {Array.from({ length: current.rating }).map((_, idx) => (
                  <Star
                    key={idx}
                    className="w-4 h-4 fill-[#D4AF37] text-[#D4AF37]"
                  />
                ))}
              </div>

              <blockquote className="font-editorial italic text-xl sm:text-2xl md:text-[28px] leading-relaxed text-[#241039]">
                &ldquo;{current.quote}&rdquo;
              </blockquote>

              <div className="mt-8">
                <p className="font-display text-sm uppercase tracking-[0.24em] text-[#32144F]">
                  {current.author}
                </p>
                <p className="mt-1 text-xs uppercase tracking-[0.2em] text-[#241039]/60">
                  {current.title} — {current.city}
                </p>
              </div>
            </motion.div>
          </AnimatePresence>
        </div>

        {/* Slider Controls */}
        <div className="mt-10 flex items-center justify-center gap-6">
          <button
            onClick={prev}
            aria-label="Previous Testimonial"
            className="p-3 border border-[#241039]/25 text-[#241039] hover:border-[#D4AF37] hover:bg-[#241039] hover:text-[#F2DFA8] transition-colors"
          >
            <ArrowLeft className="w-4 h-4" />
          </button>

          <div className="flex items-center gap-2.5">
            {TESTIMONIALS.map((t, i) => (
              <button
                key={t.id}
                onClick={() => setIndex(i)}
                aria-label={`Go to testimonial ${i + 1}`}
                className={`h-1.5 transition-all duration-300 ${
                  i === index ? 'w-8 bg-[#D4AF37]' : 'w-2 bg-[#241039]/25'
                }`}
              />
            ))}
          </div>

          <button
            onClick={next}
            aria-label="Next Testimonial"
            className="p-3 border border-[#241039]/25 text-[#241039] hover:border-[#D4AF37] hover:bg-[#241039] hover:text-[#F2DFA8] transition-colors"
          >
            <ArrowRight className="w-4 h-4" />
          </button>
        </div>
      </div>
    </section>
  );
}
