import { motion } from 'framer-motion';
import { Eye, ShoppingBag } from 'lucide-react';
import { PRODUCTS, type ProductItem, formatINR } from '../data/boutiqueData';

interface NewArrivalsProps {
  activeCategory: string;
  onSelectCategory: (cat: string) => void;
  onQuickView: (product: ProductItem) => void;
  onAddToCart: (product: ProductItem, size?: string) => void;
}

const CATEGORIES = ['All', 'Royal Ethnic', 'Modern Western', 'Bridal Edit'];

export function NewArrivals({
  activeCategory,
  onSelectCategory,
  onQuickView,
  onAddToCart,
}: NewArrivalsProps) {
  const filtered =
    activeCategory === 'All'
      ? PRODUCTS
      : PRODUCTS.filter((p) => p.category === activeCategory);

  return (
    <section
      id="new-arrivals"
      className="relative py-24 md:py-36 bg-gradient-to-b from-[#241039] via-[#32144F]/75 to-[#241039] border-t border-[#D4AF37]/15"
    >
      <div className="max-w-7xl mx-auto px-6 md:px-10">
        {/* Header + Filter Bar */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.75 }}
          className="flex flex-col lg:flex-row lg:items-end justify-between gap-8 mb-14"
        >
          <div>
            <div className="flex items-center gap-3 mb-4">
              <span className="h-[1px] w-8 bg-[#D4AF37]" />
              <span className="text-[11px] uppercase tracking-[0.34em] text-[#D4AF37]">
                Season Premiere
              </span>
            </div>
            <h2 className="font-display text-3xl md:text-5xl uppercase tracking-[0.06em] text-[#FFF9F0]">
              New <span className="gold-shimmer-text">Arrivals</span>
            </h2>
          </div>

          {/* Category Filter */}
          <div className="flex flex-wrap gap-2">
            {CATEGORIES.map((cat) => {
              const active = activeCategory === cat;
              return (
                <button
                  key={cat}
                  onClick={() => onSelectCategory(cat)}
                  className={`px-4 py-2 text-[11px] uppercase tracking-[0.22em] border transition-all duration-300 ${
                    active
                      ? 'bg-[#D4AF37] text-[#241039] border-[#D4AF37] font-medium'
                      : 'border-[#D4AF37]/30 text-[#F2DFA8]/80 hover:border-[#F2DFA8] hover:text-[#FFF9F0]'
                  }`}
                >
                  {cat}
                </button>
              );
            })}
          </div>
        </motion.div>

        {/* 6-Piece Editorial Product Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8 lg:gap-10">
          {filtered.map((product, idx) => (
            <motion.div
              key={product.id}
              layout
              initial={{ opacity: 0, y: 36 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.15 }}
              transition={{ duration: 0.65, delay: idx * 0.08 }}
              className="group relative flex flex-col bg-[#241039]/90 border border-[#D4AF37]/20 hover:border-[#D4AF37]/75 transition-all duration-500 hover:shadow-[0_18px_48px_rgba(12,4,22,0.55)]"
            >
              {/* Product Image */}
              <div className="relative aspect-[3/4] overflow-hidden bg-[#19092B]">
                <img
                  src={product.image}
                  alt={product.name}
                  loading="lazy"
                  className="w-full h-full object-cover object-top transition-transform duration-700 ease-out group-hover:scale-106"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#241039]/80 via-transparent to-transparent opacity-60 group-hover:opacity-80 transition-opacity duration-300" />

                {/* New Arrival Badge */}
                <span className="absolute top-4 left-4 px-3 py-1 bg-[#241039]/90 border border-[#D4AF37]/60 text-[10px] uppercase tracking-[0.24em] text-[#F2DFA8]">
                  {product.badge}
                </span>

                {/* Quick View & Add to Bag overlay actions */}
                <div className="absolute inset-x-4 bottom-4 flex items-center gap-2.5 translate-y-3 opacity-0 group-hover:translate-y-0 group-hover:opacity-100 transition-all duration-300">
                  <button
                    onClick={() => onQuickView(product)}
                    className="flex-1 py-2.5 px-3 bg-[#241039]/95 border border-[#D4AF37]/60 text-[10px] uppercase tracking-[0.2em] text-[#F2DFA8] hover:bg-[#32144F] hover:text-[#FFF9F0] transition-colors flex items-center justify-center gap-2"
                  >
                    <Eye className="w-3.5 h-3.5" />
                    Quick View
                  </button>
                  <button
                    onClick={() => onAddToCart(product, product.sizes[0])}
                    className="flex-1 py-2.5 px-3 bg-gradient-to-r from-[#D4AF37] to-[#F2DFA8] text-[#241039] text-[10px] font-semibold uppercase tracking-[0.2em] hover:brightness-105 transition-all flex items-center justify-center gap-2"
                  >
                    <ShoppingBag className="w-3.5 h-3.5" />
                    Add to Bag
                  </button>
                </div>
              </div>

              {/* Product Details */}
              <div className="p-6 flex flex-col flex-1 justify-between">
                <div>
                  <div className="flex items-center justify-between text-[10px] uppercase tracking-[0.24em] text-[#D4AF37]/85 mb-2">
                    <span>{product.category}</span>
                    <span className="text-[#FFF9F0]/50">{product.fabric}</span>
                  </div>
                  <h3 className="font-editorial text-xl text-[#FFF9F0] group-hover:text-[#F2DFA8] transition-colors">
                    {product.name}
                  </h3>
                </div>

                <div className="mt-4 pt-4 border-t border-[#D4AF37]/15 flex items-center justify-between">
                  <span className="text-sm md:text-base font-medium tracking-wider text-[#F2DFA8]">
                    {formatINR(product.price)}
                  </span>
                  <div className="flex items-center gap-3 lg:hidden">
                    <button
                      onClick={() => onQuickView(product)}
                      className="text-[10px] uppercase tracking-[0.22em] text-[#F2DFA8]/80 underline underline-offset-4"
                    >
                      Quick View
                    </button>
                    <button
                      onClick={() => onAddToCart(product, product.sizes[0])}
                      className="text-[10px] uppercase tracking-[0.22em] text-[#D4AF37] underline underline-offset-4"
                    >
                      + Add to Bag
                    </button>
                  </div>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
