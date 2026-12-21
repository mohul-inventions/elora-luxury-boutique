import { motion } from 'framer-motion';
import { MagneticButton } from './MagneticButton';

export function BrandStory() {
  return (
    <section
      id="about"
      className="relative py-24 md:py-36 bg-[#F2DFA8] text-[#241039] overflow-hidden"
    >
      {/* Subtle Bauhaus geometric accent */}
      <div className="pointer-events-none absolute -top-24 -right-24 w-80 h-80 rounded-full border border-[#241039]/15" />
      <div className="pointer-events-none absolute bottom-12 left-10 w-24 h-24 border border-[#241039]/15 rotate-12" />

      <div className="max-w-7xl mx-auto px-6 md:px-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
          {/* Left: Editorial Atelier Image */}
          <motion.div
            initial={{ opacity: 0, x: -36 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.85, ease: [0.22, 1, 0.36, 1] }}
            className="lg:col-span-6 relative"
          >
            <div className="relative p-3 md:p-4 border border-[#241039]/25 bg-[#FFF9F0]/60">
              <div className="relative aspect-[4/5] overflow-hidden">
                <img
                  src="/images/brand-story-atelier.jpg"
                  alt="ÉLORA Couture Atelier Craftsmanship"
                  loading="lazy"
                  className="w-full h-full object-cover transition-transform duration-700 hover:scale-105"
                />
              </div>
              {/* Floating atelier plaque */}
              <div className="mt-4 flex items-center justify-between text-[10px] uppercase tracking-[0.28em] text-[#32144F]">
                <span>Atelier Archive — 01</span>
                <span>Handcrafted in India</span>
              </div>
            </div>
          </motion.div>

          {/* Right: Brand Story & Gold Decorative Typography */}
          <motion.div
            initial={{ opacity: 0, x: 36 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.85, delay: 0.12, ease: [0.22, 1, 0.36, 1] }}
            className="lg:col-span-6"
          >
            <div className="flex items-center gap-3 mb-5">
              <span className="h-[1px] w-10 bg-[#32144F]" />
              <span className="text-[11px] uppercase tracking-[0.34em] text-[#32144F] font-semibold">
                The Maison
              </span>
            </div>

            <h2 className="font-display text-3xl sm:text-5xl leading-[1.08] uppercase tracking-[0.04em] text-[#241039]">
              CRAFTED FOR THE{' '}
              <span className="text-[#8B6512] italic font-editorial font-semibold normal-case tracking-normal block sm:inline">
                Extraordinary.
              </span>
            </h2>

            <p className="mt-7 font-editorial italic text-xl md:text-2xl text-[#32144F]/90 leading-relaxed">
              &ldquo;True luxury is never loud; it resides in the quiet authority of
              a hand-finished seam and the poise of the woman who wears it.&rdquo;
            </p>

            <p className="mt-6 text-sm md:text-base text-[#241039]/80 leading-relaxed font-normal">
              Born from a dialogue between royal Indian textile heritage and modernist
              Bauhaus proportion, ÉLORA creates garments that transcend fleeting seasons.
              Every silhouette is draped by master karigars and patternmakers—uniting
              handwoven Banarasi silks, luminous zardozi, and architectural tailoring.
            </p>

            {/* Atelier Metrics */}
            <div className="mt-9 pt-8 border-t border-[#241039]/20 grid grid-cols-3 gap-6">
              <div>
                <p className="font-display text-2xl md:text-3xl text-[#241039]">400+</p>
                <p className="mt-1 text-[10px] uppercase tracking-[0.2em] text-[#32144F]/75">
                  Atelier Hours / Bridal
                </p>
              </div>
              <div>
                <p className="font-display text-2xl md:text-3xl text-[#241039]">100%</p>
                <p className="mt-1 text-[10px] uppercase tracking-[0.2em] text-[#32144F]/75">
                  Pure Handloom Silks
                </p>
              </div>
              <div>
                <p className="font-display text-2xl md:text-3xl text-[#241039]">Bespoke</p>
                <p className="mt-1 text-[10px] uppercase tracking-[0.2em] text-[#32144F]/75">
                  Private Fittings
                </p>
              </div>
            </div>

            <div className="mt-10">
              <MagneticButton
                href="#lookbook"
                className="!bg-[#241039] !bg-none !text-[#F2DFA8] hover:!bg-[#32144F]"
              >
                View Editorial Lookbook
              </MagneticButton>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
