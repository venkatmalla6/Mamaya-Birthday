import { motion } from 'framer-motion';
import { Heart, Smile, Sparkles, Star } from 'lucide-react';
import { MEMORY_SECTION_CONTENT, type MemoryItem } from '../data/birthdayContent';

function CategoryIcon({ category }: { category: MemoryItem['category'] }) {
  if (category === 'emotion') return <Heart className="h-4 w-4 text-[#e6c770]" />;
  if (category === 'respect') return <Star className="h-4 w-4 text-[#e6c770]" />;
  return <Smile className="h-4 w-4 text-[#e6c770]" />;
}

export function MemorySection() {
  return (
    <section
      id="memories"
      className="relative z-20 mx-auto max-w-6xl px-4 py-20 sm:px-6 lg:px-8"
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
          <Sparkles className="h-3.5 w-3.5 text-[#d4af37]" />
          <span>Special Memories</span>
        </div>
        <h2 className="font-telugu text-gold-gradient mb-3 text-3xl font-bold sm:text-4xl md:text-5xl">
          {MEMORY_SECTION_CONTENT.heading}
        </h2>
        <p className="font-telugu mx-auto max-w-xl text-sm text-[#c8bca8] sm:text-base">
          {MEMORY_SECTION_CONTENT.subheading}
        </p>
      </motion.div>

      <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
        {MEMORY_SECTION_CONTENT.items.map((item, idx) => (
          <motion.div
            key={item.id}
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.15 }}
            transition={{ duration: 0.55, delay: Math.min(idx * 0.08, 0.3) }}
            whileHover={{ y: -4 }}
            className="glass-luxury relative flex flex-col justify-between rounded-2xl p-6 transition-colors duration-300 hover:border-[#e6c770]/50"
          >
            <div>
              <div className="mb-4 flex items-center justify-between">
                <span className="font-telugu inline-flex items-center gap-1.5 rounded-full border border-[#d4af37]/30 bg-[#d4af37]/10 px-3 py-1 text-xs font-medium text-[#f5e2a8]">
                  <CategoryIcon category={item.category} />
                  {item.tag}
                </span>
              </div>

              <h3 className="font-telugu mb-2 text-lg font-semibold text-[#f8f3e9]">
                {item.title}
              </h3>

              <p className="font-telugu text-base leading-relaxed text-[#ddd3c2]">
                “{item.message}”
              </p>
            </div>

            <div className="mt-6 h-px w-12 bg-gradient-to-r from-[#d4af37]/60 to-transparent" />
          </motion.div>
        ))}
      </div>
    </section>
  );
}
