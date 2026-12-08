import { AnimatePresence, motion } from 'framer-motion';
import { ArrowUp, Check, Crown, Menu, Share2, X } from 'lucide-react';
import { useEffect, useState } from 'react';
import { BIRTHDAY_CONFIG } from '../data/birthdayContent';

const NAV_ITEMS = [
  { id: 'home', label: 'Home' },
  { id: 'gallery', label: 'Gallery' },
  { id: 'memories', label: 'Memories' },
  { id: 'funny', label: 'Funny Moments' },
  { id: 'letter', label: 'Letter' },
  { id: 'cake', label: 'Cake' },
  { id: 'surprise', label: 'Surprise' },
];

export function Navigation() {
  const [activeId, setActiveId] = useState('home');
  const [scrollProgress, setScrollProgress] = useState(0);
  const [showTopBtn, setShowTopBtn] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      const scrollY = window.scrollY;
      const docHeight =
        document.documentElement.scrollHeight - window.innerHeight;
      const progress = docHeight > 0 ? Math.min(1, Math.max(0, scrollY / docHeight)) : 0;
      setScrollProgress(progress);
      setShowTopBtn(scrollY > 450);

      // Determine active section
      const offsets = NAV_ITEMS.map((item) => {
        const el = document.getElementById(item.id);
        if (!el) return { id: item.id, top: Infinity };
        return { id: item.id, top: Math.abs(el.getBoundingClientRect().top - 140) };
      });
      offsets.sort((a, b) => a.top - b.top);
      if (offsets[0] && offsets[0].top !== Infinity) {
        setActiveId(offsets[0].id);
      }
    };

    handleScroll();
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const scrollToSection = (id: string) => {
    setMobileOpen(false);
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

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
        // User cancelled or share failed; fall back to clipboard
      }
    }

    try {
      await navigator.clipboard.writeText(window.location.href);
      setCopied(true);
      setTimeout(() => setCopied(false), 2500);
    } catch {
      // Ignore clipboard failure in restricted contexts
    }
  };

  return (
    <>
      {/* Top Scroll Progress Bar */}
      <div
        aria-hidden="true"
        className="fixed top-0 right-0 left-0 z-50 h-0.5 bg-transparent"
      >
        <div
          className="h-full bg-gradient-to-r from-[#9c7a24] via-[#f5e2a8] to-[#d4af37] transition-[width] duration-150"
          style={{ width: `${scrollProgress * 100}%` }}
        />
      </div>

      {/* Main Header Nav */}
      <header className="fixed top-2 right-0 left-0 z-40 mx-auto max-w-6xl px-3 sm:px-6">
        <nav
          aria-label="Primary Navigation"
          className="glass-luxury flex items-center justify-between rounded-full px-4 py-2.5 sm:px-6"
        >
          <button
            type="button"
            onClick={() => scrollToSection('home')}
            className="flex cursor-pointer items-center gap-2 text-left focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#f5e2a8]"
          >
            <Crown className="h-4 w-4 text-[#d4af37]" />
            <span className="font-serif-display text-gold-gradient text-sm font-bold tracking-wide sm:text-base">
              Ganesh Mamaya
            </span>
          </button>

          {/* Desktop Links */}
          <ul className="hidden items-center gap-1 md:flex">
            {NAV_ITEMS.map((item) => {
              const isActive = activeId === item.id;
              return (
                <li key={item.id}>
                  <button
                    type="button"
                    onClick={() => scrollToSection(item.id)}
                    className={`cursor-pointer rounded-full px-3 py-1.5 text-xs font-medium transition ${
                      isActive
                        ? 'bg-[#d4af37]/20 text-[#f8e7b4] shadow-[inset_0_0_0_1px_rgba(212,175,55,0.45)]'
                        : 'text-[#c8bca8] hover:text-[#f8f3e9]'
                    }`}
                  >
                    {item.label}
                  </button>
                </li>
              );
            })}
          </ul>

          {/* Right Actions: Share & Mobile Menu */}
          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() => void handleShare()}
              aria-label="Share birthday surprise"
              className="inline-flex cursor-pointer items-center gap-1.5 rounded-full border border-[#d4af37]/40 bg-[#d4af37]/10 px-3 py-1.5 text-xs font-medium text-[#f5e2a8] transition hover:bg-[#d4af37]/25"
            >
              {copied ? (
                <>
                  <Check className="h-3.5 w-3.5 text-[#f5e2a8]" />
                  <span className="hidden sm:inline">Copied</span>
                </>
              ) : (
                <>
                  <Share2 className="h-3.5 w-3.5" />
                  <span className="hidden sm:inline">Share</span>
                </>
              )}
            </button>

            <button
              type="button"
              onClick={() => setMobileOpen((prev) => !prev)}
              aria-label={mobileOpen ? 'Close menu' : 'Open menu'}
              aria-expanded={mobileOpen}
              className="flex h-8 w-8 cursor-pointer items-center justify-center rounded-full border border-[#d4af37]/30 text-[#f5e2a8] md:hidden"
            >
              {mobileOpen ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
            </button>
          </div>
        </nav>

        {/* Mobile Dropdown */}
        <AnimatePresence>
          {mobileOpen && (
            <motion.div
              initial={{ opacity: 0, y: -10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              transition={{ duration: 0.2 }}
              className="glass-luxury mt-2 rounded-2xl p-3 md:hidden"
            >
              <ul className="grid grid-cols-2 gap-1.5">
                {NAV_ITEMS.map((item) => {
                  const isActive = activeId === item.id;
                  return (
                    <li key={item.id}>
                      <button
                        type="button"
                        onClick={() => scrollToSection(item.id)}
                        className={`w-full cursor-pointer rounded-xl px-3 py-2 text-left text-xs font-medium transition ${
                          isActive
                            ? 'bg-[#d4af37]/20 text-[#f8e7b4]'
                            : 'text-[#d5cab7] hover:bg-[#d4af37]/10'
                        }`}
                      >
                        {item.label}
                      </button>
                    </li>
                  );
                })}
              </ul>
            </motion.div>
          )}
        </AnimatePresence>
      </header>

      {/* Back to Top Button */}
      <AnimatePresence>
        {showTopBtn && (
          <motion.button
            type="button"
            onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
            initial={{ opacity: 0, scale: 0.85 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.85 }}
            aria-label="Back to top"
            className="glass-luxury fixed bottom-4 left-4 z-40 flex h-10 w-10 cursor-pointer items-center justify-center rounded-full text-[#f5e2a8] transition hover:border-[#e6c770] hover:bg-[#d4af37]/20 sm:bottom-6 sm:left-6"
          >
            <ArrowUp className="h-4 w-4" />
          </motion.button>
        )}
      </AnimatePresence>
    </>
  );
}
