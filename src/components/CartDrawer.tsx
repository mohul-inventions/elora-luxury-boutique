import { AnimatePresence, motion } from 'framer-motion';
import { CheckCircle2, Minus, Plus, ShoppingBag, Trash2, X } from 'lucide-react';
import { useState } from 'react';
import { type ProductItem, formatINR } from '../data/boutiqueData';
import { MagneticButton } from './MagneticButton';

export interface CartEntry {
  product: ProductItem;
  size: string;
  quantity: number;
}

interface CartDrawerProps {
  isOpen: boolean;
  onClose: () => void;
  items: CartEntry[];
  onUpdateQty: (productId: string, size: string, delta: number) => void;
  onRemove: (productId: string, size: string) => void;
  onClearCart: () => void;
}

export function CartDrawer({
  isOpen,
  onClose,
  items,
  onUpdateQty,
  onRemove,
  onClearCart,
}: CartDrawerProps) {
  const [checkedOut, setCheckedOut] = useState(false);

  const subtotal = items.reduce(
    (sum, item) => sum + item.product.price * item.quantity,
    0
  );

  const handleCheckout = () => {
    setCheckedOut(true);
    setTimeout(() => {
      onClearCart();
      setCheckedOut(false);
      onClose();
    }, 2400);
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={onClose}
          className="fixed inset-0 z-[85] bg-[#12061E]/75 backdrop-blur-sm flex justify-end"
        >
          <motion.aside
            initial={{ x: '100%' }}
            animate={{ x: 0 }}
            exit={{ x: '100%' }}
            transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
            onClick={(e) => e.stopPropagation()}
            className="w-full max-w-md h-full bg-[#241039] border-l border-[#D4AF37]/35 flex flex-col justify-between shadow-2xl"
          >
            {/* Header */}
            <div className="p-6 border-b border-[#D4AF37]/20 flex items-center justify-between">
              <div className="flex items-center gap-3">
                <ShoppingBag className="w-4 h-4 text-[#D4AF37]" />
                <h3 className="font-display text-lg uppercase tracking-[0.2em] text-[#FFF9F0]">
                  Your Atelier Bag
                </h3>
              </div>
              <button
                onClick={onClose}
                aria-label="Close Bag"
                className="p-2 border border-[#D4AF37]/30 text-[#F2DFA8] hover:border-[#F2DFA8]"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            {/* Body */}
            <div className="flex-1 overflow-y-auto p-6 space-y-6">
              {checkedOut ? (
                <div className="h-full flex flex-col items-center justify-center text-center py-16">
                  <CheckCircle2 className="w-12 h-12 text-[#D4AF37] mb-4" />
                  <h4 className="font-editorial text-2xl text-[#F2DFA8]">
                    Concierge Request Confirmed
                  </h4>
                  <p className="mt-2 text-sm text-[#FFF9F0]/70 max-w-xs">
                    Our private stylist will contact you shortly to arrange bespoke
                    packaging and white-glove delivery.
                  </p>
                </div>
              ) : items.length === 0 ? (
                <div className="h-full flex flex-col items-center justify-center text-center py-16">
                  <span className="w-14 h-14 border border-[#D4AF37]/30 flex items-center justify-center mb-5">
                    <ShoppingBag className="w-5 h-5 text-[#D4AF37]/70" />
                  </span>
                  <p className="font-editorial text-xl text-[#F2DFA8]">
                    Your atelier bag is empty
                  </p>
                  <p className="mt-2 text-xs text-[#FFF9F0]/60 tracking-wide">
                    Explore our curated couture pieces to begin your selection.
                  </p>
                </div>
              ) : (
                items.map((item) => (
                  <div
                    key={`${item.product.id}-${item.size}`}
                    className="flex gap-4 pb-5 border-b border-[#D4AF37]/15"
                  >
                    <img
                      src={item.product.image}
                      alt={item.product.name}
                      className="w-20 h-26 object-cover object-top border border-[#D4AF37]/25"
                    />
                    <div className="flex-1 flex flex-col justify-between">
                      <div>
                        <div className="flex items-start justify-between gap-2">
                          <h4 className="font-editorial text-base text-[#FFF9F0]">
                            {item.product.name}
                          </h4>
                          <button
                            onClick={() => onRemove(item.product.id, item.size)}
                            aria-label="Remove item"
                            className="text-[#FFF9F0]/40 hover:text-[#D4AF37] transition-colors"
                          >
                            <Trash2 className="w-3.5 h-3.5" />
                          </button>
                        </div>
                        <p className="text-[11px] uppercase tracking-[0.2em] text-[#D4AF37]/80 mt-1">
                          Size: {item.size}
                        </p>
                      </div>

                      <div className="flex items-center justify-between mt-3">
                        <div className="flex items-center border border-[#D4AF37]/30">
                          <button
                            onClick={() => onUpdateQty(item.product.id, item.size, -1)}
                            aria-label="Decrease quantity"
                            className="p-1.5 text-[#F2DFA8] hover:bg-[#32144F]"
                          >
                            <Minus className="w-3 h-3" />
                          </button>
                          <span className="px-3 text-xs text-[#FFF9F0]">{item.quantity}</span>
                          <button
                            onClick={() => onUpdateQty(item.product.id, item.size, 1)}
                            aria-label="Increase quantity"
                            className="p-1.5 text-[#F2DFA8] hover:bg-[#32144F]"
                          >
                            <Plus className="w-3 h-3" />
                          </button>
                        </div>
                        <span className="text-sm font-medium text-[#F2DFA8]">
                          {formatINR(item.product.price * item.quantity)}
                        </span>
                      </div>
                    </div>
                  </div>
                ))
              )}
            </div>

            {/* Footer */}
            {items.length > 0 && !checkedOut && (
              <div className="p-6 border-t border-[#D4AF37]/25 bg-[#1D0C2E]">
                <div className="flex items-center justify-between text-xs uppercase tracking-[0.22em] text-[#FFF9F0]/65 mb-2">
                  <span>Complimentary Packaging</span>
                  <span className="text-[#D4AF37]">Included</span>
                </div>
                <div className="flex items-center justify-between text-base font-medium text-[#FFF9F0] mb-6">
                  <span className="uppercase tracking-[0.18em] text-xs text-[#F2DFA8]">
                    Estimated Subtotal
                  </span>
                  <span className="text-lg text-[#F2DFA8]">{formatINR(subtotal)}</span>
                </div>
                <MagneticButton
                  variant="gold"
                  className="w-full"
                  onClick={handleCheckout}
                >
                  Request Private Checkout
                </MagneticButton>
              </div>
            )}
          </motion.aside>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
