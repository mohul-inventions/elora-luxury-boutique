import { motion } from 'framer-motion';
import { Check, Sparkles } from 'lucide-react';
import { type FormEvent, useState } from 'react';
import { MagneticButton } from './MagneticButton';

export function Newsletter() {
  const [email, setEmail] = useState('');
  const [error, setError] = useState<string | null>(null);
  const [subscribed, setSubscribed] = useState(false);

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    const trimmed = email.trim();
    const validEmail = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(trimmed);

    if (!validEmail) {
      setError('Please enter a valid email address.');
      return;
    }

    setError(null);
    setSubscribed(true);
    setEmail('');
  };

  return (
    <section className="relative py-24 md:py-32 bg-gradient-to-br from-[#241039] via-[#32144F] to-[#1A0B2B] border-t border-[#D4AF37]/30 overflow-hidden">
      {/* Subtle gold glow */}
      <div className="pointer-events-none absolute -bottom-32 left-1/2 -translate-x-1/2 w-[640px] h-64 rounded-full bg-[#D4AF37]/10 blur-3xl" />

      <motion.div
        initial={{ opacity: 0, y: 28 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.3 }}
        transition={{ duration: 0.8 }}
        className="max-w-3xl mx-auto px-6 md:px-10 text-center relative z-10"
      >
        <div className="inline-flex items-center gap-2 px-4 py-1.5 border border-[#D4AF37]/35 text-[10px] uppercase tracking-[0.3em] text-[#F2DFA8] mb-6">
          <Sparkles className="w-3 h-3 text-[#D4AF37]" />
          Private Salon Dispatch
        </div>

        <h2 className="font-display text-3xl sm:text-4xl md:text-5xl uppercase tracking-[0.06em] text-[#FFF9F0]">
          A TOUCH OF ELEGANCE,{' '}
          <span className="gold-shimmer-text block sm:inline">DELIVERED.</span>
        </h2>

        <p className="mt-5 text-sm md:text-base text-[#FFF9F0]/75 font-light max-w-xl mx-auto leading-relaxed">
          Receive private invitations to seasonal trunk shows, limited-edition atelier
          releases, and editorial lookbooks.
        </p>

        {subscribed ? (
          <motion.div
            initial={{ opacity: 0, scale: 0.96 }}
            animate={{ opacity: 1, scale: 1 }}
            className="mt-10 p-6 border border-[#D4AF37]/50 bg-[#241039]/80 inline-flex items-center gap-3 text-sm text-[#F2DFA8]"
          >
            <Check className="w-5 h-5 text-[#D4AF37]" />
            <span>
              Welcome to the Maison ÉLORA private list. Your invitation awaits.
            </span>
          </motion.div>
        ) : (
          <form
            onSubmit={handleSubmit}
            noValidate
            className="mt-10 max-w-xl mx-auto flex flex-col sm:flex-row gap-3"
          >
            <div className="flex-1 text-left">
              <input
                type="email"
                value={email}
                onChange={(e) => {
                  setEmail(e.target.value);
                  if (error) setError(null);
                }}
                placeholder="Enter your email address"
                aria-label="Email address"
                className="w-full px-5 py-3.5 bg-[#241039]/80 border border-[#D4AF37]/40 text-sm text-[#FFF9F0] placeholder:text-[#FFF9F0]/45 focus:outline-none focus:border-[#F2DFA8] transition-colors"
              />
              {error && (
                <p className="mt-2 text-xs text-[#F2DFA8] tracking-wide">{error}</p>
              )}
            </div>
            <MagneticButton type="submit" variant="gold" className="shrink-0">
              Subscribe
            </MagneticButton>
          </form>
        )}
      </motion.div>
    </section>
  );
}
