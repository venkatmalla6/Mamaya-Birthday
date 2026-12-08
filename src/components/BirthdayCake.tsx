import { AnimatePresence, motion } from 'framer-motion';
import { Cake, Flame, Mic, RotateCcw, Sparkles, Wind } from 'lucide-react';
import { useCallback, useEffect, useRef, useState } from 'react';
import { CAKE_CONTENT } from '../data/birthdayContent';

interface BirthdayCakeProps {
  onCelebrate: () => void;
}

type CakeStage = 'unlit' | 'lit' | 'blown';

export function BirthdayCake({ onCelebrate }: BirthdayCakeProps) {
  const [stage, setStage] = useState<CakeStage>('unlit');
  const [isListening, setIsListening] = useState(false);
  const [micError, setMicError] = useState<string | null>(null);

  const streamRef = useRef<MediaStream | null>(null);
  const audioCtxRef = useRef<AudioContext | null>(null);
  const rafRef = useRef<number>(0);

  const stopMic = useCallback(() => {
    if (rafRef.current) {
      cancelAnimationFrame(rafRef.current);
      rafRef.current = 0;
    }
    if (streamRef.current) {
      streamRef.current.getTracks().forEach((t) => t.stop());
      streamRef.current = null;
    }
    if (audioCtxRef.current) {
      audioCtxRef.current.close().catch(() => {});
      audioCtxRef.current = null;
    }
    setIsListening(false);
  }, []);

  useEffect(() => {
    return () => {
      stopMic();
    };
  }, [stopMic]);

  const handleLightCandles = () => {
    setMicError(null);
    setStage('lit');
  };

  const handleBlowOut = useCallback(() => {
    stopMic();
    setStage('blown');
    onCelebrate();
  }, [onCelebrate, stopMic]);

  const handleReset = () => {
    stopMic();
    setMicError(null);
    setStage('unlit');
  };

  const handleStartMic = async () => {
    setMicError(null);
    if (!navigator.mediaDevices || !navigator.mediaDevices.getUserMedia) {
      setMicError('Microphone is not supported in this browser — tap the button below to blow out the candles!');
      return;
    }

    try {
      const stream = await navigator.mediaDevices.getUserMedia({ audio: true });
      streamRef.current = stream;

      const AudioCtx =
        window.AudioContext ||
        (window as unknown as { webkitAudioContext: typeof AudioContext })
          .webkitAudioContext;
      const audioCtx = new AudioCtx();
      audioCtxRef.current = audioCtx;

      const source = audioCtx.createMediaStreamSource(stream);
      const analyser = audioCtx.createAnalyser();
      analyser.fftSize = 256;
      source.connect(analyser);

      const dataArray = new Uint8Array(analyser.frequencyBinCount);
      setIsListening(true);

      let sustainedFrames = 0;
      const detectBlow = () => {
        analyser.getByteFrequencyData(dataArray);
        // Check low-to-mid frequencies typical of blowing into a mic
        let sum = 0;
        const limit = Math.min(24, dataArray.length);
        for (let i = 0; i < limit; i++) {
          sum += dataArray[i];
        }
        const avg = sum / limit;

        if (avg > 62) {
          sustainedFrames += 1;
          if (sustainedFrames >= 6) {
            handleBlowOut();
            return;
          }
        } else {
          sustainedFrames = Math.max(0, sustainedFrames - 1);
        }

        rafRef.current = requestAnimationFrame(detectBlow);
      };

      rafRef.current = requestAnimationFrame(detectBlow);
    } catch {
      setMicError('Microphone permission denied — tap "Blow Out Candles" instead!');
      stopMic();
    }
  };

  const candles = [0, 1, 2, 3, 4];

  return (
    <section
      id="cake"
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
          <Cake className="h-3.5 w-3.5 text-[#d4af37]" />
          <span>Make A Wish</span>
        </div>
        <h2 className="font-telugu text-gold-gradient mb-3 text-3xl font-bold sm:text-4xl md:text-5xl">
          {CAKE_CONTENT.heading}
        </h2>
        <p className="font-telugu mx-auto max-w-xl text-sm text-[#c8bca8] sm:text-base">
          {CAKE_CONTENT.subheading}
        </p>
      </motion.div>

      <div className="glass-luxury relative flex flex-col items-center overflow-hidden rounded-3xl px-4 py-10 sm:px-8 sm:py-14">
        {/* Warm glow behind cake when lit */}
        <div
          aria-hidden="true"
          className={`pointer-events-none absolute top-12 left-1/2 h-64 w-64 -translate-x-1/2 rounded-full transition-opacity duration-700 blur-3xl ${
            stage === 'lit'
              ? 'bg-[#f5b942]/30 opacity-100'
              : 'bg-[#d4af37]/10 opacity-40'
          }`}
        />

        {/* 3D-Style Luxury Layered Cake */}
        <div className="relative mt-6 mb-10 flex flex-col items-center select-none">
          {/* Candles row */}
          <div className="relative z-20 -mb-2 flex items-end justify-center gap-4 sm:gap-6">
            {candles.map((c) => (
              <div key={c} className="relative flex flex-col items-center">
                {/* Flame */}
                {stage === 'lit' && (
                  <div className="animate-flame absolute -top-8 left-1/2 h-7 w-4 -translate-x-1/2">
                    <div className="h-full w-full rounded-full bg-gradient-to-t from-[#ff8c00] via-[#ffd24c] to-[#fffbe0] shadow-[0_0_16px_#ffb703,0_0_28px_#ffd166]" />
                  </div>
                )}

                {/* Smoke after blown */}
                {stage === 'blown' && (
                  <div
                    aria-hidden="true"
                    className="animate-smoke absolute -top-6 left-1/2 h-4 w-4 rounded-full bg-[#e8dfd1]/45 blur-[2px]"
                  />
                )}

                {/* Wick */}
                <div className="h-2 w-0.5 bg-[#3a2f24]" />

                {/* Candle body */}
                <div className="h-11 w-2.5 rounded-t-sm border border-[#f5e2a8]/40 bg-gradient-to-r from-[#d4af37] via-[#f7e3a1] to-[#a98122] shadow-md sm:h-12 sm:w-3" />
              </div>
            ))}
          </div>

          {/* Top Cake Tier */}
          <div className="relative z-10 h-16 w-44 rounded-t-2xl border border-[#e6c770]/45 bg-gradient-to-b from-[#2b2017] via-[#1b140e] to-[#120d09] shadow-[0_10px_25px_rgba(0,0,0,0.6)] sm:h-20 sm:w-52">
            {/* Gold frosting rim */}
            <div className="h-3.5 w-full rounded-t-2xl bg-gradient-to-r from-[#b88924] via-[#f2d479] to-[#b88924]" />
            {/* Gold pearl dots */}
            <div className="mt-2 flex justify-around px-4">
              {[0, 1, 2, 3, 4, 5].map((dot) => (
                <span
                  key={dot}
                  className="h-1.5 w-1.5 rounded-full bg-[#f5e2a8] shadow-[0_0_6px_#d4af37]"
                />
              ))}
            </div>
          </div>

          {/* Middle Cake Tier */}
          <div className="relative z-10 -mt-1 h-20 w-60 rounded-t-2xl border border-[#e6c770]/45 bg-gradient-to-b from-[#241b13] via-[#17110c] to-[#0f0b08] shadow-[0_12px_30px_rgba(0,0,0,0.65)] sm:h-24 sm:w-72">
            <div className="h-3.5 w-full rounded-t-2xl bg-gradient-to-r from-[#a3781d] via-[#ebd07b] to-[#a3781d]" />
            <div className="flex h-[calc(100%-14px)] items-center justify-center px-3">
              <span className="font-serif-display text-gold-gradient text-xs font-semibold tracking-wider sm:text-sm">
                {CAKE_CONTENT.cakeBannerText}
              </span>
            </div>
          </div>

          {/* Bottom Cake Tier */}
          <div className="relative z-10 -mt-1 h-20 w-72 rounded-t-2xl rounded-b-lg border border-[#e6c770]/45 bg-gradient-to-b from-[#1f1710] via-[#140e0a] to-[#0c0907] shadow-[0_18px_40px_rgba(0,0,0,0.8)] sm:h-24 sm:w-[22rem]">
            <div className="h-3.5 w-full rounded-t-2xl bg-gradient-to-r from-[#b88924] via-[#f5dc8b] to-[#b88924]" />
            <div className="mt-4 flex justify-center gap-3">
              <span className="h-2 w-2 rounded-full bg-[#d4af37]" />
              <span className="h-2 w-16 rounded-full bg-gradient-to-r from-transparent via-[#e6c770] to-transparent" />
              <span className="h-2 w-2 rounded-full bg-[#d4af37]" />
            </div>
          </div>

          {/* Golden Cake Stand Plate */}
          <div className="h-3.5 w-80 rounded-full bg-gradient-to-r from-[#7c5c16] via-[#f3d67d] to-[#7c5c16] shadow-[0_12px_35px_rgba(212,175,55,0.25)] sm:w-96" />
          <div className="h-4 w-24 rounded-b-xl bg-gradient-to-b from-[#b38926] to-[#5e440e]" />
        </div>

        {/* Interactive Controls */}
        <AnimatePresence mode="wait">
          {stage === 'unlit' && (
            <motion.div
              key="stage-unlit"
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              className="flex flex-col items-center gap-3"
            >
              <button
                type="button"
                onClick={handleLightCandles}
                className="font-telugu animate-gold-glow inline-flex cursor-pointer items-center gap-2.5 rounded-full border border-[#f5e2a8]/65 bg-gradient-to-r from-[#b88924] via-[#e2be58] to-[#b88924] px-8 py-3.5 text-base font-semibold text-[#0a0806] transition hover:scale-105 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#f5e2a8]"
              >
                <Flame className="h-5 w-5" />
                <span>{CAKE_CONTENT.lightButton}</span>
              </button>
            </motion.div>
          )}

          {stage === 'lit' && (
            <motion.div
              key="stage-lit"
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              className="flex flex-col items-center gap-4 text-center"
            >
              <div className="flex flex-wrap items-center justify-center gap-3">
                <button
                  type="button"
                  onClick={handleBlowOut}
                  className="font-telugu inline-flex cursor-pointer items-center gap-2 rounded-full border border-[#f5e2a8]/65 bg-gradient-to-r from-[#b88924] via-[#e2be58] to-[#b88924] px-7 py-3.5 text-base font-semibold text-[#0a0806] shadow-lg transition hover:scale-105 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#f5e2a8]"
                >
                  <Wind className="h-5 w-5" />
                  <span>{CAKE_CONTENT.blowButton}</span>
                </button>

                {!isListening && (
                  <button
                    type="button"
                    onClick={handleStartMic}
                    className="font-telugu inline-flex cursor-pointer items-center gap-2 rounded-full border border-[#d4af37]/50 bg-[#15120e] px-6 py-3.5 text-sm font-medium text-[#f5e2a8] transition hover:border-[#e6c770] hover:bg-[#1f1a14]"
                  >
                    <Mic className="h-4 w-4 text-[#d4af37]" />
                    <span>{CAKE_CONTENT.micPromptButton}</span>
                  </button>
                )}
              </div>

              {isListening && (
                <p className="font-telugu animate-pulse text-sm text-[#f5e2a8]">
                  {CAKE_CONTENT.micListeningText}
                </p>
              )}

              {micError && (
                <p className="font-telugu text-xs text-[#e6c770]/90">
                  {micError}
                </p>
              )}
            </motion.div>
          )}

          {stage === 'blown' && (
            <motion.div
              key="stage-blown"
              initial={{ opacity: 0, scale: 0.94 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0 }}
              className="flex flex-col items-center gap-5 text-center"
            >
              <div className="inline-flex items-center gap-2 rounded-2xl border border-[#d4af37]/45 bg-[#d4af37]/15 px-6 py-4">
                <Sparkles className="h-5 w-5 shrink-0 text-[#f5e2a8]" />
                <p className="font-telugu text-lg font-bold text-[#f8e7b4] sm:text-xl">
                  {CAKE_CONTENT.wishFulfilledMessage}
                </p>
              </div>

              <button
                type="button"
                onClick={handleReset}
                className="font-telugu inline-flex cursor-pointer items-center gap-2 rounded-full border border-[#d4af37]/35 px-5 py-2 text-xs text-[#c8bca8] transition hover:border-[#e6c770] hover:text-[#f5e2a8]"
              >
                <RotateCcw className="h-3.5 w-3.5" />
                <span>{CAKE_CONTENT.resetCakeButton}</span>
              </button>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </section>
  );
}
