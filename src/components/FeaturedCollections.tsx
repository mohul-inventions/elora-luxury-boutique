import { motion } from 'framer-motion';
import { ArrowUpRight } from 'lucide-react';
import { COLLECTIONS } from '../data/boutiqueData';

interface FeaturedCollectionsProps {
  onSelectCategory?: (category: string) => void;
}

export function FeaturedCollections({ onSelectCategory }: FeaturedCollectionsProps) {
  return (
    <section
      id="collections"
      className="relative py-24 md:py-32 bg-[#241039] editorial-grain border-t border-[#D4AF37]/15"
    >
      <div className="max-w-7xl mx-auto px-6 md:px-10">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 28 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
          className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-16"
        >
          <div>
            <div className="flex items-center gap-3 mb-4">
              <span className="h-[1px] w-8 bg-[#D4AF37]" />
              <span className="text-[11px] uppercase tracking-[0.34em] text-[#D4AF37]">
                Curated Houses
              </span>
            </div>
            <h2 className="font-display text-3xl md:text-5xl uppercase tracking-[0.06em] text-[#FFF9F0]">
              Featured <span className="gold-shimmer-text">Collections</span>
            </h2>
          </div>
          <p className="max-w-md text-sm md:text-base text-[#FFF9F0]/70 font-light leading-relaxed">
            Three signature expressions of the ÉLORA atelier—each silhouette sculpted with
            architectural discipline and heirloom craft.
          </p>
        </motion.div>

        {/* Three Architectural Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 lg:gap-10">
          {COLLECTIONS.map((col, idx) => (
            <motion.article
              key={col.id}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.75, delay: idx * 0.14, ease: [0.22, 1, 0.36, 1] }}
              className={`group relative flex flex-col bg-[#32144F]/55 border border-[#D4AF37]/25 hover:border-[#D4AF37]/80 transition-colors duration-500 ${
                idx === 1 ? 'md:translate-y-8' : ''
              }`}
            >
              {/* Image Container */}
              <div
                data-cursor="Explore"
                className="relative aspect-[3/4] overflow-hidden bg-[#1A0B2B]"
              >
                <img
                  src={col.image}
                  alt={col.title}
                  loading="lazy"
                  className="w-full h-full object-cover object-top transition-transform duration-700 ease-out group-hover:scale-108"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#241039] via-[#241039]/15 to-transparent opacity-80 group-hover:opacity-65 transition-opacity duration-500" />
                <span className="absolute top-4 left-4 px-3 py-1 bg-[#241039]/85 backdrop-blur-sm border border-[#D4AF37]/40 text-[10px] tracking-[0.26em] uppercase text-[#F2DFA8]">
                  {col.tag}
                </span>
              </div>

              {/* Card Body */}
              <div className="p-7 flex flex-col flex-1 justify-between">
                <div>
                  <p className="text-[11px] uppercase tracking-[0.24em] text-[#F2DFA8]/75 mb-2">
                    {col.subtitle}
                  </p>
                  <h3 className="font-display text-2xl tracking-[0.04em] text-[#D4AF37] group-hover:text-[#F2DFA8] transition-colors">
                    {col.title}
                  </h3>
                  <p className="mt-3 text-sm text-[#FFF9F0]/70 font-light leading-relaxed">
                    {col.description}
                  </p>
                </div>

                <a
                  href="#new-arrivals"
                  onClick={() => {
                    if (onSelectCategory) {
                      const map: Record<string, string> = {
                        'royal-ethnic': 'Royal Ethnic',
                        'modern-western': 'Modern Western',
                        'timeless-bridal': 'Bridal Edit',
                      };
                      onSelectCategory(map[col.id] ?? 'All');
                    }
                  }}
                  className="mt-7 pt-5 border-t border-[#D4AF37]/20 inline-flex items-center justify-between text-xs uppercase tracking-[0.24em] text-[#F2DFA8] group-hover:text-[#FFF9F0] transition-colors"
                >
                  <span>Explore Collection</span>
                  <ArrowUpRight className="w-4 h-4 text-[#D4AF37] transition-transform duration-300 group-hover:translate-x-1 group-hover:-translate-y-1" />
                </a>
              </div>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
}
