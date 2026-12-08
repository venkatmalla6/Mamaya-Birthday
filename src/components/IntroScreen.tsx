import { motion } from 'framer-motion';
import { Sparkles } from 'lucide-react';
import { INTRO_CONTENT } from '../data/birthdayContent';

interface IntroScreenProps {
  onReveal: () => void;
}

export function IntroScreen({ onReveal }: IntroScreenProps) {
  return (
    <motion.section
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0, scale: 1.05, filter: 'blur(8px)' }}
      transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
      className="relative z-20 flex min-h-screen w-full flex-col items-center justify-center overflow-hidden bg-[#070606] px-6 text-center"
    >
      {/* Warm golden spotlight radial glow */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(212,175,55,0.16)_0%,rgba(212,175,55,0.04)_38%,transparent_72%)]"
      />

      {/* Subtle luxury corner frame accents */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-5 rounded-3xl border border-[#d4af37]/15 sm:inset-10"
      />

      <div className="relative z-10 flex max-w-2xl flex-col items-center">
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.25 }}
          className="mb-6 inline-flex items-center gap-2 rounded-full border border-[#d4af37]/30 bg-[#14110e]/80 px-4 py-1.5 text-xs tracking-[0.22em] text-[#e6c770] uppercase"
        >
          <Sparkles className="h-3.5 w-3.5 text-[#d4af37]" />
          <span>Special Celebration</span>
        </motion.div>

        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.9, delay: 0.45 }}
          className="font-telugu mb-5 text-2xl font-medium tracking-wide text-[#f8f3e9]/90 sm:text-3xl md:text-4xl"
        >
          {INTRO_CONTENT.leadText}
        </motion.p>

        <motion.h1
          initial={{ opacity: 0, scale: 0.94 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 1, delay: 0.75 }}
          className="font-serif-display text-gold-gradient mb-4 text-4xl font-bold tracking-tight sm:text-6xl md:text-7xl"
        >
          {INTRO_CONTENT.nameText}
        </motion.h1>

        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.8, delay: 1.05 }}
          className="font-telugu mb-10 text-sm text-[#c8bca8] sm:text-base"
        >
          {INTRO_CONTENT.subNote}
        </motion.p>

        <motion.button
          type="button"
          onClick={onReveal}
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 1.25 }}
          whileHover={{ scale: 1.04 }}
          whileTap={{ scale: 0.97 }}
          className="font-telugu animate-gold-glow group relative inline-flex cursor-pointer items-center gap-3 overflow-hidden rounded-full border border-[#e6c770]/70 bg-gradient-to-r from-[#b88924] via-[#e2be58] to-[#b88924] px-8 py-4 text-base font-semibold text-[#0a0806] shadow-2xl transition-all focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#f5e2a8] sm:px-10 sm:text-lg"
        >
          <Sparkles className="h-5 w-5 transition-transform duration-300 group-hover:rotate-12" />
          <span>{INTRO_CONTENT.ctaButton}</span>
        </motion.button>
      </div>
    </motion.section>
  );
}
