import { AnimatePresence, motion } from 'framer-motion';
import { Heart, Mail, MailOpen, Sparkles } from 'lucide-react';
import { useState } from 'react';
import { LETTER_CONTENT } from '../data/birthdayContent';

export function PersonalLetter() {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <section
      id="letter"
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
          <Mail className="h-3.5 w-3.5 text-[#d4af37]" />
          <span>From The Heart</span>
        </div>
        <h2 className="font-telugu text-gold-gradient text-3xl font-bold sm:text-4xl md:text-5xl">
          {LETTER_CONTENT.sectionTitle}
        </h2>
      </motion.div>

      <div className="flex flex-col items-center">
        <AnimatePresence mode="wait">
          {!isOpen ? (
            <motion.button
              key="envelope-closed"
              type="button"
              onClick={() => setIsOpen(true)}
              initial={{ opacity: 0, scale: 0.94 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.92, y: -12 }}
              whileHover={{ scale: 1.02, y: -4 }}
              whileTap={{ scale: 0.98 }}
              transition={{ duration: 0.35 }}
              className="group relative flex w-full max-w-md cursor-pointer flex-col items-center justify-center overflow-hidden rounded-3xl border border-[#d4af37]/45 bg-gradient-to-b from-[#1a1510] to-[#0d0b09] p-8 shadow-[0_24px_60px_rgba(0,0,0,0.75)] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#f5e2a8] sm:p-12"
            >
              {/* Envelope flap geometric lines */}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-x-0 top-0 h-28 border-b border-[#d4af37]/25 bg-gradient-to-b from-[#d4af37]/10 to-transparent"
                style={{
                  clipPath: 'polygon(0 0, 100% 0, 50% 100%)',
                }}
              />

              {/* Wax gold seal */}
              <div className="animate-gold-glow relative z-10 mb-6 flex h-20 w-20 items-center justify-center rounded-full border-2 border-[#f5e2a8]/70 bg-gradient-to-br from-[#e7c667] via-[#c4962a] to-[#8a6514] text-[#0b0907] shadow-xl transition-transform duration-300 group-hover:scale-110">
                <Heart className="h-8 w-8 fill-[#0b0907]/80" />
              </div>

              <span className="font-telugu relative z-10 text-lg font-semibold text-[#f5e2a8] sm:text-xl">
                {LETTER_CONTENT.tapPrompt}
              </span>
              <span className="mt-2 inline-flex items-center gap-1.5 text-xs tracking-[0.2em] text-[#c8bca8] uppercase">
                <Sparkles className="h-3.5 w-3.5 text-[#d4af37]" />
                Tap to Open Seal
              </span>
            </motion.button>
          ) : (
            <motion.article
              key="letter-open"
              initial={{ opacity: 0, y: 28, scale: 0.96 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: 16, scale: 0.96 }}
              transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
              className="glass-luxury relative w-full max-w-2xl overflow-hidden rounded-3xl p-6 sm:p-10 md:p-12"
            >
              {/* Subtle top gold accent */}
              <div
                aria-hidden="true"
                className="absolute inset-x-0 top-0 h-1 bg-gradient-to-r from-transparent via-[#d4af37] to-transparent"
              />

              <div className="mb-6 flex items-center justify-between border-b border-[#d4af37]/20 pb-4">
                <div className="inline-flex items-center gap-2 text-xs tracking-[0.2em] text-[#e6c770] uppercase">
                  <MailOpen className="h-4 w-4 text-[#d4af37]" />
                  <span>Personal Letter</span>
                </div>
                <button
                  type="button"
                  onClick={() => setIsOpen(false)}
                  className="font-sans-body cursor-pointer rounded-full border border-[#d4af37]/30 px-3 py-1 text-xs text-[#c8bca8] transition hover:border-[#e6c770] hover:text-[#f5e2a8]"
                >
                  Fold Letter
                </button>
              </div>

              <div className="font-telugu space-y-5 text-base leading-relaxed text-[#efe7d8] sm:text-lg">
                <p className="text-lg font-semibold text-[#f5e2a8] sm:text-xl">
                  {LETTER_CONTENT.salutation}
                </p>

                {LETTER_CONTENT.paragraphs.map((para, index) => (
                  <p key={index}>{para}</p>
                ))}

                <div className="pt-4">
                  <p className="text-[#c8bca8]">{LETTER_CONTENT.closing}</p>
                  <p className="text-gold-gradient mt-1 text-xl font-bold">
                    {LETTER_CONTENT.signature}
                  </p>
                </div>
              </div>
            </motion.article>
          )}
        </AnimatePresence>
      </div>
    </section>
  );
}
