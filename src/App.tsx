import { AnimatePresence, motion } from 'framer-motion';
import { Check } from 'lucide-react';
import { useCallback, useState } from 'react';
import { BrandStory } from './components/BrandStory';
import { CartDrawer, type CartEntry } from './components/CartDrawer';
import { CustomCursor } from './components/CustomCursor';
import { FeaturedCollections } from './components/FeaturedCollections';
import { Footer } from './components/Footer';
import { Hero } from './components/Hero';
import { Lookbook } from './components/Lookbook';
import { Navbar } from './components/Navbar';
import { NewArrivals } from './components/NewArrivals';
import { Newsletter } from './components/Newsletter';
import { Preloader } from './components/Preloader';
import { QuickViewModal } from './components/QuickViewModal';
import { Testimonials } from './components/Testimonials';
import { type ProductItem } from './data/boutiqueData';

export function App() {
  const [preloaderDone, setPreloaderDone] = useState(false);
  const [activeCategory, setActiveCategory] = useState<string>('All');
  const [quickViewProduct, setQuickViewProduct] = useState<ProductItem | null>(null);
  const [cartOpen, setCartOpen] = useState(false);
  const [cart, setCart] = useState<CartEntry[]>([]);
  const [toastMessage, setToastMessage] = useState<string | null>(null);

  const handlePreloaderComplete = useCallback(() => {
    setPreloaderDone(true);
  }, []);

  const showToast = (msg: string) => {
    setToastMessage(msg);
    setTimeout(() => {
      setToastMessage((curr) => (curr === msg ? null : curr));
    }, 2600);
  };

  const handleAddToCart = (product: ProductItem, size?: string) => {
    const chosenSize = size || product.sizes[0];
    setCart((prev) => {
      const existing = prev.find(
        (item) => item.product.id === product.id && item.size === chosenSize
      );
      if (existing) {
        return prev.map((item) =>
          item.product.id === product.id && item.size === chosenSize
            ? { ...item, quantity: item.quantity + 1 }
            : item
        );
      }
      return [...prev, { product, size: chosenSize, quantity: 1 }];
    });
    showToast(`Added ${product.name} (${chosenSize}) to your bag`);
  };

  const handleUpdateQty = (productId: string, size: string, delta: number) => {
    setCart((prev) =>
      prev
        .map((item) =>
          item.product.id === productId && item.size === size
            ? { ...item, quantity: item.quantity + delta }
            : item
        )
        .filter((item) => item.quantity > 0)
    );
  };

  const handleRemoveItem = (productId: string, size: string) => {
    setCart((prev) =>
      prev.filter((item) => !(item.product.id === productId && item.size === size))
    );
  };

  const totalCount = cart.reduce((sum, item) => sum + item.quantity, 0);

  return (
    <div className="min-h-screen bg-[#241039] text-[#FFF9F0]">
      {!preloaderDone && <Preloader onComplete={handlePreloaderComplete} />}
      <CustomCursor />

      <Navbar cartCount={totalCount} onOpenCart={() => setCartOpen(true)} />

      <motion.main
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.8 }}
      >
        <Hero />
        <FeaturedCollections onSelectCategory={setActiveCategory} />
        <NewArrivals
          activeCategory={activeCategory}
          onSelectCategory={setActiveCategory}
          onQuickView={setQuickViewProduct}
          onAddToCart={handleAddToCart}
        />
        <BrandStory />
        <Lookbook />
        <Testimonials />
        <Newsletter />
      </motion.main>

      <Footer />

      <QuickViewModal
        product={quickViewProduct}
        onClose={() => setQuickViewProduct(null)}
        onAddToCart={handleAddToCart}
      />

      <CartDrawer
        isOpen={cartOpen}
        onClose={() => setCartOpen(false)}
        items={cart}
        onUpdateQty={handleUpdateQty}
        onRemove={handleRemoveItem}
        onClearCart={() => setCart([])}
      />

      {/* Subtle Add-to-Bag Toast */}
      <AnimatePresence>
        {toastMessage && (
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 16 }}
            className="fixed bottom-6 right-6 z-[95] px-5 py-3.5 bg-[#241039]/95 backdrop-blur-md border border-[#D4AF37]/60 shadow-2xl flex items-center gap-3 text-xs tracking-wide text-[#F2DFA8]"
          >
            <Check className="w-4 h-4 text-[#D4AF37] shrink-0" />
            <span>{toastMessage}</span>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

export default App;
