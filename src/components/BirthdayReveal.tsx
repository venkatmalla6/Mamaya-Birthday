import { motion } from 'framer-motion';
import { Calendar, ChevronDown, Crown, Sparkles } from 'lucide-react';
import { BIRTHDAY_CONFIG, REVEAL_CONTENT } from '../data/birthdayContent';
import type { BirthdayStatus } from '../hooks/useBirthday';

interface BirthdayRevealProps {
  birthday: BirthdayStatus;
  onExploreClick: () => void;
}

export function BirthdayReveal({ birthday, onExploreClick }: BirthdayRevealProps) {
  return (
    <section
      id="home"
      className="relative z-20 flex min-h-screen w-full flex-col items-center justify-center overflow-hidden px-4 pt-24 pb-16 text-center sm:px-6"
    >
      {/* Cinematic golden spotlight */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute top-0 left-1/2 h-[540px] w-[min(92vw,760px)] -translate-x-1/2 rounded-full bg-[radial-gradient(ellipse_at_top,rgba(212,175,55,0.22),rgba(212,175,55,0.06)_45%,transparent_75%)] blur-2xl"
      />

      <motion.div
        initial={{ opacity: 0, y: 28 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
        className="relative z-10 mx-auto flex max-w-4xl flex-col items-center"
      >
        {/* Mode badge: Birthday Celebration Mode (Dec 9) vs Normal Viewing Mode */}
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ delay: 0.2, duration: 0.6 }}
          className={`mb-6 inline-flex items-center gap-2 rounded-full border px-4 py-1.5 text-xs font-medium sm:text-sm ${
            birthday.isBirthdayToday
              ? 'border-[#f5e2a8]/60 bg-[#d4af37]/20 text-[#f9ebc4] shadow-[0_0_25px_rgba(212,175,55,0.3)]'
              : 'border-[#d4af37]/30 bg-[#14110e]/80 text-[#e6c770]'
          }`}
        >
          <Crown className="h-4 w-4 text-[#e6c770]" />
          <span className="font-telugu">
            {birthday.isBirthdayToday
              ? REVEAL_CONTENT.birthdayModeBadge
              : REVEAL_CONTENT.normalModeBadge}
          </span>
        </motion.div>

        {/* Main Telugu Birthday Heading */}
        <motion.h1
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.35, duration: 0.9 }}
          className="font-telugu text-gold-gradient mb-4 text-3xl leading-snug font-bold tracking-tight sm:text-5xl md:text-6xl"
        >
          {REVEAL_CONTENT.teluguHeading}
        </motion.h1>

        {/* English Luxury Serif Subheading */}
        <motion.h2
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.55, duration: 0.8 }}
          className="font-serif-display mb-6 text-xl font-medium tracking-wide text-[#f8f3e9] sm:text-3xl md:text-4xl"
        >
          {REVEAL_CONTENT.englishHeading}
        </motion.h2>

        {/* Date of Birth Banner */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.7, duration: 0.8 }}
          className="mb-8 flex items-center gap-3 rounded-full border border-[#d4af37]/35 bg-[#110e0b]/90 px-6 py-2.5 text-xs tracking-[0.28em] text-[#e6c770] sm:text-sm"
        >
          <Calendar className="h-4 w-4 text-[#d4af37]" />
          <span>{BIRTHDAY_CONFIG.dobDisplay}</span>
        </motion.div>

        {/* Dynamic Live Age Card */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.85, duration: 0.8 }}
          className="glass-luxury mb-9 grid w-full max-w-xl grid-cols-1 gap-4 rounded-2xl p-5 sm:grid-cols-2 sm:p-6"
        >
          <div className="flex flex-col items-center justify-center rounded-xl border border-[#d4af37]/15 bg-[#0a0908]/60 p-4">
            <span className="text-xs tracking-[0.2em] text-[#c8bca8] uppercase">
              Celebrating
            </span>
            <div className="mt-1 flex items-baseline gap-2">
              <span className="font-serif-display text-gold-gradient text-4xl font-bold sm:text-5xl">
                {birthday.age}
              </span>
              <span className="font-sans-body text-sm font-medium text-[#e6c770]">
                Years Strong
              </span>
            </div>
          </div>

          <div className="flex flex-col items-center justify-center rounded-xl border border-[#d4af37]/15 bg-[#0a0908]/60 p-4">
            <span className="text-xs tracking-[0.2em] text-[#c8bca8] uppercase">
              {birthday.isBirthdayToday ? 'Special Day' : 'Next Dec 9'}
            </span>
            <div className="mt-1 flex items-center gap-2">
              <Sparkles className="h-4 w-4 text-[#d4af37]" />
              <span className="font-sans-body text-base font-semibold text-[#f8f3e9] sm:text-lg">
                {birthday.isBirthdayToday
                  ? 'Birthday Celebration Today!'
                  : `${birthday.daysUntilBirthday} ${birthday.daysUntilBirthday === 1 ? 'day' : 'days'} until Birthday`}
              </span>
            </div>
          </div>
        </motion.div>

        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1.0, duration: 0.8 }}
          className="font-telugu mb-10 max-w-xl text-base text-[#d8cebe] sm:text-lg"
        >
          {REVEAL_CONTENT.subtitle}
        </motion.p>

        <motion.button
          type="button"
          onClick={onExploreClick}
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 1.15, duration: 0.7 }}
          className="font-telugu inline-flex cursor-pointer items-center gap-2 rounded-full border border-[#d4af37]/45 bg-[#15120e]/90 px-6 py-3 text-sm font-medium text-[#f5e2a8] transition hover:border-[#e6c770] hover:bg-[#1e1913] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#e6c770]"
        >
          <span>Explore Sweet Memories</span>
          <ChevronDown className="h-4 w-4 animate-bounce text-[#d4af37]" />
        </motion.button>
      </motion.div>
    </section>
  );
}
