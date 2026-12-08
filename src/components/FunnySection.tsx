import { AnimatePresence, motion } from 'framer-motion';
import { Laugh, RefreshCw, Sparkles } from 'lucide-react';
import { useCallback, useState } from 'react';
import { FUNNY_SECTION_HEADER, MAMAYA_JOKES } from '../data/jokes';

export function FunnySection() {
  const [jokeIndex, setJokeIndex] = useState(0);

  const handleNextJoke = useCallback(() => {
    setJokeIndex((prev) => {
      if (MAMAYA_JOKES.length <= 1) return 0;
      let next = Math.floor(Math.random() * MAMAYA_JOKES.length);
      if (next === prev) {
        next = (prev + 1) % MAMAYA_JOKES.length;
      }
      return next;
    });
  }, []);

  const currentJoke = MAMAYA_JOKES[jokeIndex];

  return (
    <section
      id="funny"
      className="relative z-20 mx-auto max-w-5xl px-4 py-20 sm:px-6 lg:px-8"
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
          <Laugh className="h-3.5 w-3.5 text-[#d4af37]" />
          <span>Fun &amp; Smiles</span>
        </div>
        <h2 className="font-telugu text-gold-gradient mb-3 text-3xl font-bold sm:text-4xl md:text-5xl">
          {FUNNY_SECTION_HEADER.heading}
        </h2>
        <p className="font-telugu mx-auto max-w-xl text-sm text-[#c8bca8] sm:text-base">
          {FUNNY_SECTION_HEADER.subheading}
        </p>
      </motion.div>

      {/* Featured interactive joke card */}
      <div className="glass-luxury relative mx-auto max-w-3xl overflow-hidden rounded-3xl p-6 text-center sm:p-10">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -top-24 left-1/2 h-48 w-72 -translate-x-1/2 rounded-full bg-[#d4af37]/15 blur-3xl"
        />

        <AnimatePresence mode="wait">
          <motion.div
            key={currentJoke.id}
            initial={{ opacity: 0, y: 16, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -16, scale: 0.98 }}
            transition={{ duration: 0.35 }}
            className="relative z-10 flex min-h-[150px] flex-col items-center justify-center"
          >
            <span className="font-telugu mb-4 inline-flex items-center gap-1.5 rounded-full border border-[#d4af37]/35 bg-[#d4af37]/12 px-3.5 py-1 text-xs font-medium text-[#f5e2a8]">
              <Sparkles className="h-3 w-3 text-[#d4af37]" />
              {currentJoke.tag}
            </span>

            <p className="font-telugu text-xl leading-relaxed font-semibold text-[#f8f3e9] sm:text-2xl md:text-3xl">
              “{currentJoke.line}”
            </p>
          </motion.div>
        </AnimatePresence>

        <div className="relative z-10 mt-8 flex justify-center">
          <motion.button
            type="button"
            onClick={handleNextJoke}
            whileHover={{ scale: 1.04 }}
            whileTap={{ scale: 0.96 }}
            className="font-telugu inline-flex cursor-pointer items-center gap-2.5 rounded-full border border-[#e6c770]/60 bg-gradient-to-r from-[#b88924] via-[#e2be58] to-[#b88924] px-7 py-3.5 text-sm font-semibold text-[#0a0806] shadow-[0_8px_28px_rgba(212,175,55,0.28)] transition focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#f5e2a8] sm:text-base"
          >
            <RefreshCw className="h-4 w-4" />
            <span>{FUNNY_SECTION_HEADER.nextButton}</span>
          </motion.button>
        </div>
      </div>

      {/* Quick highlight trio below */}
      <div className="mt-8 grid grid-cols-1 gap-4 sm:grid-cols-3">
        {MAMAYA_JOKES.slice(0, 3).map((item) => (
          <div
            key={item.id}
            className="rounded-2xl border border-[#d4af37]/20 bg-[#110e0b]/70 p-4 text-center"
          >
            <p className="font-telugu text-sm leading-relaxed text-[#dfd4c1]">
              {item.line}
            </p>
          </div>
        ))}
      </div>
    </section>
  );
}
