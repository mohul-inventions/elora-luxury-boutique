import { AnimatePresence, motion } from 'framer-motion';
import { ShoppingBag, Sparkles, X } from 'lucide-react';
import { useEffect, useState } from 'react';
import { type ProductItem, formatINR } from '../data/boutiqueData';
import { MagneticButton } from './MagneticButton';

interface QuickViewModalProps {
  product: ProductItem | null;
  onClose: () => void;
  onAddToCart: (product: ProductItem, size: string) => void;
}

export function QuickViewModal({ product, onClose, onAddToCart }: QuickViewModalProps) {
  const [selectedSize, setSelectedSize] = useState<string>('');

  useEffect(() => {
    if (product) {
      setSelectedSize(product.sizes[0]);
    }
  }, [product]);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [onClose]);

  return (
    <AnimatePresence>
      {product && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={onClose}
          className="fixed inset-0 z-[80] bg-[#12061E]/85 backdrop-blur-md flex items-center justify-center p-4 md:p-8"
        >
          <motion.div
            role="dialog"
            aria-modal="true"
            aria-label={product.name}
            initial={{ opacity: 0, y: 28, scale: 0.97 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 20, scale: 0.97 }}
            transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
            onClick={(e) => e.stopPropagation()}
            className="relative w-full max-w-4xl bg-[#241039] border border-[#D4AF37]/45 grid grid-cols-1 md:grid-cols-2 overflow-hidden shadow-[0_30px_90px_rgba(0,0,0,0.75)]"
          >
            <button
              onClick={onClose}
              aria-label="Close Quick View"
              className="absolute top-4 right-4 z-20 p-2 bg-[#241039]/80 border border-[#D4AF37]/40 text-[#F2DFA8] hover:text-[#FFF9F0] hover:border-[#F2DFA8] transition-colors"
            >
              <X className="w-4 h-4" />
            </button>

            {/* Left Image */}
            <div className="relative aspect-[3/4] md:aspect-auto md:h-full bg-[#19092B]">
              <img
                src={product.image}
                alt={product.name}
                className="w-full h-full object-cover object-top"
              />
              <span className="absolute top-4 left-4 px-3 py-1 bg-[#241039]/90 border border-[#D4AF37]/50 text-[10px] uppercase tracking-[0.25em] text-[#F2DFA8]">
                {product.badge}
              </span>
            </div>

            {/* Right Info */}
            <div className="p-8 md:p-10 flex flex-col justify-between">
              <div>
                <div className="flex items-center gap-2 text-[10px] uppercase tracking-[0.28em] text-[#D4AF37] mb-3">
                  <Sparkles className="w-3.5 h-3.5" />
                  <span>{product.category}</span>
                </div>

                <h3 className="font-editorial text-2xl md:text-3xl text-[#FFF9F0]">
                  {product.name}
                </h3>

                <p className="mt-3 text-xl font-medium tracking-wider text-[#F2DFA8]">
                  {formatINR(product.price)}
                </p>

                <p className="mt-5 text-sm text-[#FFF9F0]/75 font-light leading-relaxed">
                  {product.description}
                </p>

                <div className="mt-5 py-3 border-y border-[#D4AF37]/20 text-xs text-[#F2DFA8]/85 flex items-center justify-between">
                  <span className="uppercase tracking-[0.2em] text-[#FFF9F0]/55">Fabric</span>
                  <span>{product.fabric}</span>
                </div>

                {/* Size Selector */}
                <div className="mt-6">
                  <span className="block text-[10px] uppercase tracking-[0.25em] text-[#FFF9F0]/60 mb-3">
                    Select Size
                  </span>
                  <div className="flex flex-wrap gap-2">
                    {product.sizes.map((size) => (
                      <button
                        key={size}
                        onClick={() => setSelectedSize(size)}
                        className={`px-3.5 py-2 text-xs uppercase tracking-[0.18em] border transition-colors ${
                          selectedSize === size
                            ? 'bg-[#D4AF37] text-[#241039] border-[#D4AF37] font-semibold'
                            : 'border-[#D4AF37]/30 text-[#F2DFA8] hover:border-[#F2DFA8]'
                        }`}
                      >
                        {size}
                      </button>
                    ))}
                  </div>
                </div>
              </div>

              <div className="mt-8 pt-6 border-t border-[#D4AF37]/20">
                <MagneticButton
                  variant="gold"
                  className="w-full"
                  onClick={() => {
                    onAddToCart(product, selectedSize || product.sizes[0]);
                    onClose();
                  }}
                >
                  <ShoppingBag className="w-4 h-4" />
                  Add to Bag — {formatINR(product.price)}
                </MagneticButton>
              </div>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
