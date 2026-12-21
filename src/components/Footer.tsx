import { MapPin, Mail, Phone } from 'lucide-react';

export function Footer() {
  return (
    <footer
      id="contact"
      className="bg-[#180A27] text-[#FFF9F0] border-t border-[#D4AF37]/25 pt-20 pb-10"
    >
      <div className="max-w-7xl mx-auto px-6 md:px-10">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-12 pb-14 border-b border-[#D4AF37]/20">
          {/* Brand */}
          <div className="md:col-span-5">
            <span className="font-display text-3xl tracking-[0.24em] gold-shimmer-text">
              ÉLORA
            </span>
            <p className="mt-3 font-editorial italic text-lg text-[#F2DFA8]">
              &ldquo;Elegance Is An Attitude.&rdquo;
            </p>
            <p className="mt-4 text-sm text-[#FFF9F0]/65 font-light max-w-sm leading-relaxed">
              An international luxury fashion house celebrating heritage Indian
              craftsmanship and architectural modern couture.
            </p>

            {/* Social Icons */}
            <div className="mt-7 flex items-center gap-4">
              <a
                href="#contact"
                aria-label="ÉLORA on Instagram"
                className="p-2.5 border border-[#D4AF37]/35 text-[#F2DFA8] hover:border-[#F2DFA8] hover:bg-[#32144F] transition-colors"
              >
                <svg
                  className="w-4 h-4"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.75"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                >
                  <rect width="20" height="20" x="2" y="2" rx="5" ry="5" />
                  <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
                  <line x1="17.5" x2="17.51" y1="6.5" y2="6.5" />
                </svg>
              </a>
              <a
                href="#contact"
                aria-label="ÉLORA on Pinterest"
                className="p-2.5 border border-[#D4AF37]/35 text-[#F2DFA8] hover:border-[#F2DFA8] hover:bg-[#32144F] transition-colors"
              >
                {/* Clean geometric Pinterest P icon */}
                <svg
                  className="w-4 h-4"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.75"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                >
                  <circle cx="12" cy="12" r="9" />
                  <path d="M10 17l1.5-6.5" />
                  <path d="M10.5 13.5c.8.5 2.5.4 3.2-.8.7-1.2.3-3-1.2-3.5-1.7-.6-3.5.6-3.5 2.5" />
                </svg>
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div className="md:col-span-3">
            <h4 className="text-[11px] uppercase tracking-[0.28em] text-[#D4AF37] mb-5">
              Maison
            </h4>
            <ul className="space-y-3 text-sm text-[#FFF9F0]/75 font-light">
              <li>
                <a href="#collections" className="hover:text-[#F2DFA8] transition-colors">
                  Collections
                </a>
              </li>
              <li>
                <a href="#new-arrivals" className="hover:text-[#F2DFA8] transition-colors">
                  New Arrivals
                </a>
              </li>
              <li>
                <a href="#about" className="hover:text-[#F2DFA8] transition-colors">
                  Our Story
                </a>
              </li>
              <li>
                <a href="#lookbook" className="hover:text-[#F2DFA8] transition-colors">
                  Lookbook
                </a>
              </li>
            </ul>
          </div>

          {/* Contact Placeholders */}
          <div className="md:col-span-4">
            <h4 className="text-[11px] uppercase tracking-[0.28em] text-[#D4AF37] mb-5">
              Flagship Atelier
            </h4>
            <ul className="space-y-4 text-sm text-[#FFF9F0]/75 font-light">
              <li className="flex items-start gap-3">
                <MapPin className="w-4 h-4 text-[#D4AF37] shrink-0 mt-0.5" />
                <span>
                  14 Heritage Boulevard, Kala Ghoda, Mumbai — 400001 (Demo Address)
                </span>
              </li>
              <li className="flex items-center gap-3">
                <Phone className="w-4 h-4 text-[#D4AF37] shrink-0" />
                <span>+91 22 4000 0000 (Private Concierge)</span>
              </li>
              <li className="flex items-center gap-3">
                <Mail className="w-4 h-4 text-[#D4AF37] shrink-0" />
                <span>concierge@elora-atelier.example</span>
              </li>
            </ul>
          </div>
        </div>

        <div className="pt-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-[11px] uppercase tracking-[0.22em] text-[#FFF9F0]/45">
          <p>&copy; {new Date().getFullYear()} ÉLORA — The Art of Elegance. All rights reserved.</p>
          <p>Haute Couture Demo</p>
        </div>
      </div>
    </footer>
  );
}
