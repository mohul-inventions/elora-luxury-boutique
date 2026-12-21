import { AnimatePresence, motion } from 'framer-motion';
import { Menu, ShoppingBag, X } from 'lucide-react';
import { useEffect, useState } from 'react';

interface NavbarProps {
  cartCount: number;
  onOpenCart: () => void;
}

const NAV_LINKS = [
  { label: 'Collections', href: '#collections' },
  { label: 'New Arrivals', href: '#new-arrivals' },
  { label: 'About', href: '#about' },
  { label: 'Lookbook', href: '#lookbook' },
  { label: 'Contact', href: '#contact' },
];

export function Navbar({ cartCount, onOpenCart }: NavbarProps) {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 48);
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <>
      <motion.header
        initial={{ y: -32, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
          scrolled
            ? 'bg-[#241039]/90 backdrop-blur-md border-b border-[#D4AF37]/25 py-3.5 shadow-[0_10px_40px_rgba(12,4,22,0.45)]'
            : 'bg-gradient-to-b from-[#241039]/80 via-[#241039]/30 to-transparent py-5'
        }`}
      >
        <div className="max-w-7xl mx-auto px-6 md:px-10 flex items-center justify-between">
          {/* Left: Brand Logo */}
          <a
            href="#hero"
            className="group flex items-center gap-3 focus:outline-none"
            aria-label="ÉLORA Home"
          >
            <span className="w-7 h-7 border border-[#D4AF37]/70 flex items-center justify-center relative">
              <span className="w-2.5 h-2.5 rounded-full border border-[#F2DFA8] group-hover:scale-125 transition-transform duration-300" />
            </span>
            <span className="font-display text-2xl md:text-[26px] tracking-[0.22em] gold-shimmer-text">
              ÉLORA
            </span>
          </a>

          {/* Center: Bauhaus-inspired uppercase navigation */}
          <nav className="hidden lg:flex items-center gap-9">
            {NAV_LINKS.map((link) => (
              <a
                key={link.href}
                href={link.href}
                className="group relative py-1 text-[11px] uppercase tracking-[0.26em] text-[#FFF9F0]/85 hover:text-[#F2DFA8] transition-colors font-medium"
              >
                {link.label}
                <span className="absolute left-0 -bottom-0.5 w-full h-[1px] bg-gradient-to-r from-[#D4AF37] to-[#F2DFA8] scale-x-0 group-hover:scale-x-100 origin-left transition-transform duration-300 ease-out" />
              </a>
            ))}
          </nav>

          {/* Right: Shopping Bag & Mobile Toggle */}
          <div className="flex items-center gap-5">
            <button
              onClick={onOpenCart}
              aria-label="Open Shopping Bag"
              className="group relative flex items-center gap-2.5 text-xs uppercase tracking-[0.2em] text-[#F2DFA8] hover:text-[#FFF9F0] transition-colors"
            >
              <span className="relative p-2 border border-[#D4AF37]/40 group-hover:border-[#F2DFA8] transition-colors">
                <ShoppingBag className="w-4 h-4 stroke-[1.5]" />
                <AnimatePresence mode="popLayout">
                  {cartCount > 0 && (
                    <motion.span
                      key={cartCount}
                      initial={{ scale: 0.5, opacity: 0 }}
                      animate={{ scale: 1, opacity: 1 }}
                      exit={{ scale: 0.5, opacity: 0 }}
                      className="absolute -top-2 -right-2 min-w-[18px] h-[18px] px-1 rounded-full bg-[#D4AF37] text-[#241039] text-[10px] font-semibold flex items-center justify-center"
                    >
                      {cartCount}
                    </motion.span>
                  )}
                </AnimatePresence>
              </span>
              <span className="hidden sm:inline text-[11px] tracking-[0.22em]">Bag</span>
            </button>

            <button
              onClick={() => setMobileOpen(true)}
              aria-label="Open Menu"
              className="lg:hidden p-2 border border-[#D4AF37]/40 text-[#F2DFA8]"
            >
              <Menu className="w-5 h-5 stroke-[1.5]" />
            </button>
          </div>
        </div>
      </motion.header>

      {/* Mobile Navigation Drawer */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[70] bg-[#180928]/95 backdrop-blur-xl flex flex-col justify-between p-8 lg:hidden"
          >
            <div className="flex items-center justify-between border-b border-[#D4AF37]/20 pb-5">
              <span className="font-display text-2xl tracking-[0.22em] gold-shimmer-text">
                ÉLORA
              </span>
              <button
                onClick={() => setMobileOpen(false)}
                aria-label="Close Menu"
                className="p-2 border border-[#D4AF37]/40 text-[#F2DFA8]"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <nav className="flex flex-col gap-6 my-auto">
              {NAV_LINKS.map((link, idx) => (
                <motion.a
                  key={link.href}
                  href={link.href}
                  onClick={() => setMobileOpen(false)}
                  initial={{ x: -24, opacity: 0 }}
                  animate={{ x: 0, opacity: 1 }}
                  transition={{ delay: 0.08 * idx }}
                  className="font-display text-2xl uppercase tracking-[0.2em] text-[#FFF9F0] hover:text-[#D4AF37] transition-colors flex items-baseline gap-4"
                >
                  <span className="text-xs font-sans text-[#D4AF37]/70">0{idx + 1}</span>
                  {link.label}
                </motion.a>
              ))}
            </nav>

            <div className="border-t border-[#D4AF37]/20 pt-5 text-xs tracking-[0.22em] uppercase text-[#F2DFA8]/70">
              Elegance Is An Attitude.
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
