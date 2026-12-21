import { AnimatePresence, motion } from 'framer-motion';
import { ChevronLeft, ChevronRight, Expand, X } from 'lucide-react';
import { useEffect, useState } from 'react';
import { LOOKBOOK_ITEMS, type LookbookItem } from '../data/boutiqueData';

export function Lookbook() {
  const [selectedIdx, setSelectedIdx] = useState<number | null>(null);

  const selectedItem: LookbookItem | null =
    selectedIdx !== null ? LOOKBOOK_ITEMS[selectedIdx] : null;

  useEffect(() => {
    const handleKey = (e: KeyboardEvent) => {
      if (selectedIdx === null) return;
      if (e.key === 'Escape') setSelectedIdx(null);
      if (e.key === 'ArrowRight')
        setSelectedIdx((i) => (i !== null ? (i + 1) % LOOKBOOK_ITEMS.length : null));
      if (e.key === 'ArrowLeft')
        setSelectedIdx((i) =>
          i !== null ? (i - 1 + LOOKBOOK_ITEMS.length) % LOOKBOOK_ITEMS.length : null
        );
    };
    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, [selectedIdx]);

  return (
    <section
      id="lookbook"
      className="relative py-24 md:py-36 bg-[#241039] border-t border-[#D4AF37]/15"
    >
      <div className="max-w-7xl mx-auto px-6 md:px-10">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.75 }}
          className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-16"
        >
          <div>
            <div className="flex items-center gap-3 mb-4">
              <span className="h-[1px] w-8 bg-[#D4AF37]" />
              <span className="text-[11px] uppercase tracking-[0.34em] text-[#D4AF37]">
                Campaign Archive
              </span>
            </div>
            <h2 className="font-display text-3xl md:text-5xl uppercase tracking-[0.06em] text-[#FFF9F0]">
              The <span className="gold-shimmer-text">Lookbook</span>
            </h2>
          </div>
          <p className="max-w-md text-sm md:text-base text-[#FFF9F0]/70 font-light">
            An asymmetric study in shadow, gold, and silhouette. Select any frame to
            inspect the full editorial plate.
          </p>
        </motion.div>

        {/* Asymmetric Bauhaus Editorial Grid */}
        <div className="grid grid-cols-1 md:grid-cols-12 gap-6 lg:gap-8">
          {/* Frame 1: Wide */}
          <motion.div
            initial={{ opacity: 0, y: 32 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.7 }}
            onClick={() => setSelectedIdx(0)}
            data-cursor="Expand"
            className="md:col-span-7 group relative aspect-[16/10] overflow-hidden border border-[#D4AF37]/25 cursor-pointer"
          >
            <img
              src={LOOKBOOK_ITEMS[0].image}
              alt={LOOKBOOK_ITEMS[0].title}
              loading="lazy"
              className="w-full h-full object-cover object-top transition-transform duration-700 group-hover:scale-106"
            />
            <LookbookOverlay item={LOOKBOOK_ITEMS[0]} />
          </motion.div>

          {/* Frame 2: Tall */}
          <motion.div
            initial={{ opacity: 0, y: 32 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.7, delay: 0.1 }}
            onClick={() => setSelectedIdx(1)}
            data-cursor="Expand"
            className="md:col-span-5 group relative aspect-[3/4] md:aspect-auto md:h-full overflow-hidden border border-[#D4AF37]/25 cursor-pointer"
          >
            <img
              src={LOOKBOOK_ITEMS[1].image}
              alt={LOOKBOOK_ITEMS[1].title}
              loading="lazy"
              className="w-full h-full object-cover object-top transition-transform duration-700 group-hover:scale-106"
            />
            <LookbookOverlay item={LOOKBOOK_ITEMS[1]} />
          </motion.div>

          {/* Frame 3 */}
          <motion.div
            initial={{ opacity: 0, y: 32 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.7, delay: 0.12 }}
            onClick={() => setSelectedIdx(2)}
            data-cursor="Expand"
            className="md:col-span-4 group relative aspect-[4/5] overflow-hidden border border-[#D4AF37]/25 cursor-pointer"
          >
            <img
              src={LOOKBOOK_ITEMS[2].image}
              alt={LOOKBOOK_ITEMS[2].title}
              loading="lazy"
              className="w-full h-full object-cover object-top transition-transform duration-700 group-hover:scale-106"
            />
            <LookbookOverlay item={LOOKBOOK_ITEMS[2]} />
          </motion.div>

          {/* Frame 4 */}
          <motion.div
            initial={{ opacity: 0, y: 32 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.7, delay: 0.18 }}
            onClick={() => setSelectedIdx(3)}
            data-cursor="Expand"
            className="md:col-span-4 group relative aspect-[4/5] overflow-hidden border border-[#D4AF37]/25 cursor-pointer"
          >
            <img
              src={LOOKBOOK_ITEMS[3].image}
              alt={LOOKBOOK_ITEMS[3].title}
              loading="lazy"
              className="w-full h-full object-cover object-top transition-transform duration-700 group-hover:scale-106"
            />
            <LookbookOverlay item={LOOKBOOK_ITEMS[3]} />
          </motion.div>

          {/* Frame 5 */}
          <motion.div
            initial={{ opacity: 0, y: 32 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.7, delay: 0.24 }}
            onClick={() => setSelectedIdx(4)}
            data-cursor="Expand"
            className="md:col-span-4 group relative aspect-[4/5] overflow-hidden border border-[#D4AF37]/25 cursor-pointer"
          >
            <img
              src={LOOKBOOK_ITEMS[4].image}
              alt={LOOKBOOK_ITEMS[4].title}
              loading="lazy"
              className="w-full h-full object-cover object-top transition-transform duration-700 group-hover:scale-106"
            />
            <LookbookOverlay item={LOOKBOOK_ITEMS[4]} />
          </motion.div>
        </div>
      </div>

      {/* Click-to-Expand Lightbox Modal */}
      <AnimatePresence>
        {selectedItem && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setSelectedIdx(null)}
            className="fixed inset-0 z-[90] bg-[#10041C]/92 backdrop-blur-lg flex items-center justify-center p-4 md:p-10"
          >
            <button
              onClick={() => setSelectedIdx(null)}
              aria-label="Close Lookbook"
              className="absolute top-6 right-6 p-2.5 border border-[#D4AF37]/50 text-[#F2DFA8] hover:text-[#FFF9F0]"
            >
              <X className="w-5 h-5" />
            </button>

            <button
              onClick={(e) => {
                e.stopPropagation();
                setSelectedIdx((i) =>
                  i !== null ? (i - 1 + LOOKBOOK_ITEMS.length) % LOOKBOOK_ITEMS.length : 0
                );
              }}
              aria-label="Previous Lookbook Plate"
              className="hidden md:flex absolute left-6 p-3 border border-[#D4AF37]/40 text-[#F2DFA8] hover:border-[#F2DFA8]"
            >
              <ChevronLeft className="w-5 h-5" />
            </button>

            <motion.div
              key={selectedItem.id}
              initial={{ opacity: 0, scale: 0.96 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.96 }}
              onClick={(e) => e.stopPropagation()}
              className="max-w-4xl w-full flex flex-col items-center"
            >
              <img
                src={selectedItem.image}
                alt={selectedItem.title}
                className="max-h-[75vh] w-auto object-contain border border-[#D4AF37]/40 shadow-2xl"
              />
              <div className="mt-5 text-center">
                <span className="text-[10px] uppercase tracking-[0.3em] text-[#D4AF37]">
                  {selectedItem.season}
                </span>
                <h3 className="mt-1 font-display text-2xl text-[#FFF9F0] tracking-wider">
                  {selectedItem.title}
                </h3>
                <p className="mt-1 text-sm text-[#FFF9F0]/70 font-light">
                  {selectedItem.caption}
                </p>
              </div>
            </motion.div>

            <button
              onClick={(e) => {
                e.stopPropagation();
                setSelectedIdx((i) =>
                  i !== null ? (i + 1) % LOOKBOOK_ITEMS.length : 0
                );
              }}
              aria-label="Next Lookbook Plate"
              className="hidden md:flex absolute right-6 p-3 border border-[#D4AF37]/40 text-[#F2DFA8] hover:border-[#F2DFA8]"
            >
              <ChevronRight className="w-5 h-5" />
            </button>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}

function LookbookOverlay({ item }: { item: LookbookItem }) {
  return (
    <div className="absolute inset-0 bg-gradient-to-t from-[#241039]/90 via-[#241039]/15 to-transparent opacity-80 group-hover:opacity-95 transition-opacity duration-300 flex flex-col justify-between p-6">
      <div className="flex justify-end">
        <span className="p-2 bg-[#241039]/75 border border-[#D4AF37]/40 text-[#F2DFA8] opacity-0 group-hover:opacity-100 transition-opacity duration-300">
          <Expand className="w-3.5 h-3.5" />
        </span>
      </div>
      <div>
        <span className="text-[10px] uppercase tracking-[0.26em] text-[#D4AF37]">
          {item.season}
        </span>
        <h3 className="mt-1 font-display text-xl md:text-2xl text-[#FFF9F0]">
          {item.title}
        </h3>
      </div>
    </div>
  );
}
