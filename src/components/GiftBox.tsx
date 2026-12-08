import { AnimatePresence, motion } from 'framer-motion';
import { Gift, Heart, Sparkles } from 'lucide-react';
import { useState } from 'react';
import { GIFT_CONTENT } from '../data/birthdayContent';

interface GiftBoxProps {
  onCelebrate: () => void;
}

export function GiftBox({ onCelebrate }: GiftBoxProps) {
  const [isOpened, setIsOpened] = useState(false);

  const handleOpen = () => {
    if (!isOpened) {
      setIsOpened(true);
      onCelebrate();
    }
  };

  return (
    <section
      id="surprise"
      className="relative z-20 mx-auto max-w-4xl px-4 py-20 sm:px-6 lg:px-8"
    >
      <div className="gold-divider mb-20" />

      <motion.div
        initial={{ opacity: 0, y: 24 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.2 }}
        transition={{ duration: 0.7 }}
        className="mb-12 text-center"
      >
        <div className="mb-3 inline-flex items-center gap-2 rounded-full border border-[#d4af37]/30 bg-[#14110e]/80 px-4 py-1 text-xs tracking-[0.2em] text-[#e6c770] uppercase">
          <Gift className="h-3.5 w-3.5 text-[#d4af37]" />
          <span>Special Gift</span>
        </div>
        <h2 className="font-telugu text-gold-gradient text-3xl font-bold sm:text-4xl md:text-5xl">
          {GIFT_CONTENT.promptText}
        </h2>
      </motion.div>

      <div className="glass-luxury relative flex min-h-[340px] flex-col items-center justify-center overflow-hidden rounded-3xl p-8 text-center sm:p-12">
        {/* Golden light beam when opened */}
        <AnimatePresence>
          {isOpened && (
            <motion.div
              initial={{ opacity: 0, scale: 0.6 }}
              animate={{ opacity: 1, scale: 1.25 }}
              transition={{ duration: 0.9 }}
              aria-hidden="true"
              className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(245,226,168,0.26)_0%,rgba(212,175,55,0.08)_45%,transparent_75%)]"
            />
          )}
        </AnimatePresence>

        <AnimatePresence mode="wait">
          {!isOpened ? (
            <motion.button
              key="gift-closed"
              type="button"
              onClick={handleOpen}
              initial={{ opacity: 0, scale: 0.92 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 1.12, y: -20 }}
              whileHover={{ scale: 1.05, y: -4 }}
              whileTap={{ scale: 0.96 }}
              className="group relative z-10 flex cursor-pointer flex-col items-center focus-visible:outline-2 focus-visible:outline-offset-8 focus-visible:outline-[#f5e2a8]"
            >
              {/* Golden Bow */}
              <div className="relative -mb-2 flex items-center justify-center">
                <div className="h-7 w-10 -rotate-12 rounded-full border-2 border-[#f7e3a1] bg-[#d4af37]/30" />
                <div className="h-5 w-5 rounded-full bg-gradient-to-br from-[#f8e7b4] to-[#b58927] shadow-md" />
                <div className="h-7 w-10 rotate-12 rounded-full border-2 border-[#f7e3a1] bg-[#d4af37]/30" />
              </div>

              {/* Box Lid */}
              <div className="relative z-10 h-8 w-44 rounded-xl border border-[#f5e2a8]/60 bg-gradient-to-r from-[#231b13] via-[#35281a] to-[#231b13] shadow-lg transition-transform duration-300 group-hover:-translate-y-1.5 sm:w-52">
                <div className="mx-auto h-full w-7 bg-gradient-to-b from-[#f3d67d] to-[#b88924]" />
              </div>

              {/* Box Base */}
              <div className="relative flex h-32 w-40 items-center justify-center rounded-b-2xl border border-t-0 border-[#d4af37]/50 bg-gradient-to-b from-[#1a140e] to-[#0d0a07] shadow-[0_20px_50px_rgba(0,0,0,0.8)] sm:h-36 sm:w-48">
                <div className="h-full w-7 bg-gradient-to-b from-[#e4c15c] to-[#9b731b]" />
                <div className="absolute inset-x-0 top-1/2 h-5 -translate-y-1/2 bg-gradient-to-r from-[#9b731b] via-[#f2d479] to-[#9b731b] opacity-90" />
              </div>

              <span className="font-telugu mt-6 inline-flex items-center gap-2 rounded-full border border-[#d4af37]/40 bg-[#14110e] px-5 py-2 text-sm font-medium text-[#f5e2a8]">
                <Sparkles className="h-4 w-4 text-[#d4af37]" />
                {GIFT_CONTENT.tapToOpen}
              </span>
            </motion.button>
          ) : (
            <motion.div
              key="gift-opened"
              initial={{ opacity: 0, y: 24, scale: 0.92 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
              className="relative z-10 flex max-w-xl flex-col items-center"
            >
              <div className="animate-float-slow mb-5 flex h-16 w-16 items-center justify-center rounded-full border border-[#f5e2a8]/60 bg-gradient-to-br from-[#e7c667] to-[#9b731b] text-[#090807] shadow-[0_0_30px_rgba(212,175,55,0.45)]">
                <Heart className="h-8 w-8 fill-[#090807]/85" />
              </div>

              <h3 className="font-telugu text-gold-gradient mb-4 text-2xl leading-snug font-bold sm:text-3xl md:text-4xl">
                {GIFT_CONTENT.revealedTitle}
              </h3>

              <p className="font-telugu text-base leading-relaxed text-[#e6dccb] sm:text-lg">
                {GIFT_CONTENT.revealedSubtitle}
              </p>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </section>
  );
}
