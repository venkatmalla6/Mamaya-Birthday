import { motion } from 'framer-motion';
import { Check, Heart, RotateCcw, Share2, Sparkles } from 'lucide-react';
import { useState } from 'react';
import { BIRTHDAY_CONFIG, FINALE_CONTENT } from '../data/birthdayContent';

interface FinalCelebrationProps {
  onReplay: () => void;
}

export function FinalCelebration({ onReplay }: FinalCelebrationProps) {
  const [copied, setCopied] = useState(false);
  const [bgPhotoMissing, setBgPhotoMissing] = useState(false);

  const handleShare = async () => {
    const shareData = {
      title: BIRTHDAY_CONFIG.shareTitle,
      text: BIRTHDAY_CONFIG.shareText,
      url: window.location.href,
    };

    if (navigator.share) {
      try {
        await navigator.share(shareData);
        return;
      } catch {
        // Fallback to clipboard
      }
    }

    try {
      await navigator.clipboard.writeText(window.location.href);
      setCopied(true);
      setTimeout(() => setCopied(false), 3000);
    } catch {
      // Ignore
    }
  };

  return (
    <section
      id="finale"
      className="relative z-20 flex min-h-[85vh] w-full flex-col items-center justify-center overflow-hidden px-4 py-24 text-center sm:px-6"
    >
      <div className="gold-divider absolute top-0 right-0 left-0 mx-auto max-w-4xl" />

      {/* Subtle optional photo backdrop if user added family-01.jpg */}
      {!bgPhotoMissing && (
        <img
          src={`${import.meta.env.BASE_URL}images/mamaya/family-01.jpg`}
          alt=""
          aria-hidden="true"
          onError={() => setBgPhotoMissing(true)}
          className="pointer-events-none absolute inset-0 h-full w-full object-cover opacity-15 blur-[2px]"
        />
      )}

      {/* Golden vignette overlay */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(212,175,55,0.16)_0%,rgba(7,6,6,0.9)_62%,#070606_100%)]"
      />

      <motion.div
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.25 }}
        transition={{ duration: 0.9 }}
        className="relative z-10 mx-auto flex max-w-3xl flex-col items-center"
      >
        <div className="mb-6 flex h-16 w-16 items-center justify-center rounded-full border border-[#f5e2a8]/50 bg-[#d4af37]/15 text-[#f5e2a8] shadow-[0_0_35px_rgba(212,175,55,0.3)]">
          <Sparkles className="h-7 w-7" />
        </div>

        <h2 className="font-telugu text-gold-gradient mb-5 text-3xl leading-snug font-bold sm:text-5xl md:text-6xl">
          {FINALE_CONTENT.mainHeading}
        </h2>

        <p className="font-telugu mb-6 max-w-xl text-lg text-[#f2eadc] sm:text-2xl">
          {FINALE_CONTENT.subHeading}
        </p>

        <div className="mb-10 inline-flex items-center gap-2 rounded-full border border-[#d4af37]/35 bg-[#14110e]/85 px-6 py-2.5 text-base font-semibold text-[#f5e2a8]">
          <Heart className="h-4 w-4 fill-[#d4af37] text-[#d4af37]" />
          <span className="font-serif-display tracking-wide">
            {FINALE_CONTENT.loveLine}
          </span>
        </div>

        <div className="flex flex-wrap items-center justify-center gap-4">
          <motion.button
            type="button"
            onClick={onReplay}
            whileHover={{ scale: 1.04 }}
            whileTap={{ scale: 0.97 }}
            className="font-telugu inline-flex cursor-pointer items-center gap-2.5 rounded-full border border-[#f5e2a8]/65 bg-gradient-to-r from-[#b88924] via-[#e2be58] to-[#b88924] px-7 py-3.5 text-sm font-semibold text-[#0a0806] shadow-[0_10px_30px_rgba(212,175,55,0.3)] transition sm:text-base"
          >
            <RotateCcw className="h-4 w-4" />
            <span>{FINALE_CONTENT.replayButton}</span>
          </motion.button>

          <motion.button
            type="button"
            onClick={() => void handleShare()}
            whileHover={{ scale: 1.04 }}
            whileTap={{ scale: 0.97 }}
            className="font-telugu inline-flex cursor-pointer items-center gap-2.5 rounded-full border border-[#d4af37]/45 bg-[#15120e]/90 px-7 py-3.5 text-sm font-medium text-[#f5e2a8] transition hover:border-[#e6c770] hover:bg-[#1e1913] sm:text-base"
          >
            {copied ? (
              <>
                <Check className="h-4 w-4 text-[#f5e2a8]" />
                <span>{FINALE_CONTENT.copiedText}</span>
              </>
            ) : (
              <>
                <Share2 className="h-4 w-4 text-[#d4af37]" />
                <span>{FINALE_CONTENT.shareButton}</span>
              </>
            )}
          </motion.button>
        </div>

        <p className="font-sans-body mt-14 text-xs text-[#9c8f7b]">
          Made with love by your nephew • {BIRTHDAY_CONFIG.dobDisplay}
        </p>
      </motion.div>
    </section>
  );
}
