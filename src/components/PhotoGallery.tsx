import { AnimatePresence, motion } from 'framer-motion';
import {
  Camera,
  ChevronLeft,
  ChevronRight,
  ImagePlus,
  Maximize2,
  X,
} from 'lucide-react';
import { useCallback, useEffect, useRef, useState } from 'react';
import { GALLERY_IMAGES, type GalleryImageItem } from '../data/galleryImages';

export function PhotoGallery() {
  const [missingIds, setMissingIds] = useState<Record<string, boolean>>({});
  const [activeIndex, setActiveIndex] = useState<number | null>(null);
  const touchStartX = useRef<number | null>(null);

  const handleImageError = useCallback((id: string) => {
    setMissingIds((prev) => (prev[id] ? prev : { ...prev, [id]: true }));
  }, []);

  const closeLightbox = useCallback(() => {
    setActiveIndex(null);
  }, []);

  const goPrev = useCallback(() => {
    setActiveIndex((prev) => {
      if (prev === null) return null;
      return (prev - 1 + GALLERY_IMAGES.length) % GALLERY_IMAGES.length;
    });
  }, []);

  const goNext = useCallback(() => {
    setActiveIndex((prev) => {
      if (prev === null) return null;
      return (prev + 1) % GALLERY_IMAGES.length;
    });
  }, []);

  useEffect(() => {
    if (activeIndex === null) return;

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') closeLightbox();
      if (e.key === 'ArrowLeft') goPrev();
      if (e.key === 'ArrowRight') goNext();
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [activeIndex, closeLightbox, goPrev, goNext]);

  const activeItem: GalleryImageItem | null =
    activeIndex !== null ? GALLERY_IMAGES[activeIndex] : null;

  return (
    <section
      id="gallery"
      className="relative z-20 mx-auto max-w-6xl px-4 py-20 sm:px-6 lg:px-8"
    >
      <motion.div
        initial={{ opacity: 0, y: 24 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.2 }}
        transition={{ duration: 0.7 }}
        className="mb-12 text-center"
      >
        <div className="mb-3 inline-flex items-center gap-2 rounded-full border border-[#d4af37]/30 bg-[#14110e]/80 px-4 py-1 text-xs tracking-[0.2em] text-[#e6c770] uppercase">
          <Camera className="h-3.5 w-3.5 text-[#d4af37]" />
          <span>Personal Gallery</span>
        </div>
        <h2 className="font-serif-display text-gold-gradient mb-3 text-3xl font-bold sm:text-4xl md:text-5xl">
          Cherished Memories Gallery
        </h2>
        <p className="font-sans-body mx-auto max-w-xl text-sm text-[#c8bca8] sm:text-base">
          Click any photo to view full size • Swipe left or right to browse
        </p>
      </motion.div>

      <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {GALLERY_IMAGES.map((item, idx) => {
          const isMissing = Boolean(missingIds[item.id]);
          const aspectClass =
            item.aspect === 'portrait'
              ? 'aspect-[4/5]'
              : item.aspect === 'square'
                ? 'aspect-square'
                : 'aspect-[4/3]';

          return (
            <motion.article
              key={item.id}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.15 }}
              transition={{ duration: 0.6, delay: Math.min(idx * 0.08, 0.35) }}
              className="group glass-luxury relative flex flex-col overflow-hidden rounded-2xl transition-all duration-300 hover:-translate-y-1 hover:border-[#e6c770]/55 hover:shadow-[0_18px_45px_rgba(212,175,55,0.16)]"
            >
              <button
                type="button"
                onClick={() => setActiveIndex(idx)}
                aria-label={`View ${item.title}`}
                className={`relative w-full cursor-pointer overflow-hidden bg-[#0c0a08] text-left focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#e6c770] ${aspectClass}`}
              >
                {!isMissing ? (
                  <>
                    <img
                      src={item.src}
                      alt={`${item.title} - ${item.caption}`}
                      loading="lazy"
                      onError={() => handleImageError(item.id)}
                      className="h-full w-full object-cover object-top transition-transform duration-700 group-hover:scale-105"
                    />
                    <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#070606]/85 via-transparent to-transparent opacity-80 transition-opacity duration-300 group-hover:opacity-95" />
                    <div className="pointer-events-none absolute top-3 right-3 rounded-full border border-[#d4af37]/40 bg-[#090807]/75 p-2 text-[#f5e2a8] opacity-0 transition-opacity duration-300 group-hover:opacity-100">
                      <Maximize2 className="h-4 w-4" />
                    </div>
                  </>
                ) : (
                  <div className="flex h-full w-full flex-col items-center justify-center bg-[radial-gradient(circle_at_center,rgba(212,175,55,0.12),rgba(10,9,8,0.95))] p-6 text-center">
                    <div className="mb-3 rounded-full border border-[#d4af37]/35 bg-[#16120d] p-3.5 text-[#e6c770]">
                      <ImagePlus className="h-6 w-6" />
                    </div>
                    <p className="font-sans-body mb-1 text-sm font-semibold text-[#f5e2a8]">
                      Add Photograph
                    </p>
                    <p className="font-mono text-xs text-[#d4af37]/90">
                      /public/images/mamaya/{item.filename}
                    </p>
                    <p className="font-sans-body mt-2 text-xs text-[#b5aa98]">
                      Place this file in the folder to display it here
                    </p>
                  </div>
                )}
              </button>

              <div className="flex flex-1 flex-col justify-between p-5">
                <div>
                  <h3 className="font-telugu text-lg font-semibold text-[#f8f3e9]">
                    {item.title}
                  </h3>
                  <p className="font-telugu mt-1 text-sm text-[#c8bca8]">
                    {item.caption}
                  </p>
                </div>
              </div>
            </motion.article>
          );
        })}
      </div>

      {/* Lightbox Modal with Prev/Next & Mobile Swipe */}
      <AnimatePresence>
        {activeItem && activeIndex !== null && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.25 }}
            onClick={closeLightbox}
            onTouchStart={(e) => {
              touchStartX.current = e.touches[0]?.clientX ?? null;
            }}
            onTouchEnd={(e) => {
              if (touchStartX.current === null) return;
              const endX = e.changedTouches[0]?.clientX ?? touchStartX.current;
              const diff = touchStartX.current - endX;
              if (Math.abs(diff) > 45) {
                if (diff > 0) goNext();
                else goPrev();
              }
              touchStartX.current = null;
            }}
            role="dialog"
            aria-modal="true"
            aria-label={activeItem.title}
            className="fixed inset-0 z-50 flex items-center justify-center bg-black/92 p-4 backdrop-blur-md"
          >
            <div
              onClick={(e) => e.stopPropagation()}
              className="glass-luxury relative flex max-h-[90vh] w-full max-w-4xl flex-col overflow-hidden rounded-2xl"
            >
              {/* Top bar */}
              <div className="flex items-center justify-between border-b border-[#d4af37]/20 px-4 py-3 sm:px-6">
                <div className="font-telugu text-sm font-medium text-[#e6c770]">
                  {activeIndex + 1} / {GALLERY_IMAGES.length} • {activeItem.title}
                </div>
                <button
                  type="button"
                  onClick={closeLightbox}
                  aria-label="Close lightbox"
                  className="cursor-pointer rounded-full border border-[#d4af37]/30 p-1.5 text-[#f8f3e9] transition hover:bg-[#d4af37]/20"
                >
                  <X className="h-5 w-5" />
                </button>
              </div>

              {/* Media area */}
              <div className="relative flex min-h-[300px] flex-1 items-center justify-center bg-[#070606] p-2 sm:min-h-[440px] sm:p-4">
                {!missingIds[activeItem.id] ? (
                  <img
                    src={activeItem.src}
                    alt={`${activeItem.title} - ${activeItem.caption}`}
                    onError={() => handleImageError(activeItem.id)}
                    className="max-h-[65vh] w-auto max-w-full rounded-lg object-contain"
                  />
                ) : (
                  <div className="flex flex-col items-center justify-center p-8 text-center">
                    <ImagePlus className="mb-3 h-10 w-10 text-[#d4af37]" />
                    <p className="font-sans-body text-base font-semibold text-[#f5e2a8]">
                      Photo not added yet
                    </p>
                    <p className="mt-2 font-mono text-xs text-[#e6c770]">
                      /public/images/mamaya/{activeItem.filename}
                    </p>
                  </div>
                )}

                <button
                  type="button"
                  onClick={goPrev}
                  aria-label="Previous photo"
                  className="absolute left-3 top-1/2 -translate-y-1/2 cursor-pointer rounded-full border border-[#d4af37]/40 bg-black/70 p-2.5 text-[#f5e2a8] transition hover:bg-[#d4af37]/25"
                >
                  <ChevronLeft className="h-5 w-5" />
                </button>
                <button
                  type="button"
                  onClick={goNext}
                  aria-label="Next photo"
                  className="absolute right-3 top-1/2 -translate-y-1/2 cursor-pointer rounded-full border border-[#d4af37]/40 bg-black/70 p-2.5 text-[#f5e2a8] transition hover:bg-[#d4af37]/25"
                >
                  <ChevronRight className="h-5 w-5" />
                </button>
              </div>

              {/* Caption */}
              <div className="border-t border-[#d4af37]/20 px-5 py-4 text-center">
                <p className="font-telugu text-base font-semibold text-[#f8f3e9]">
                  {activeItem.title}
                </p>
                <p className="font-telugu mt-1 text-sm text-[#c8bca8]">
                  {activeItem.caption}
                </p>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
