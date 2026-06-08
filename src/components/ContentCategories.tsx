import { motion } from 'framer-motion';

const categories = [
  {
    icon: 'auto_stories',
    title: 'Quran',
    sub: 'Recitations · 114 surahs',
    body: 'Verse-by-verse navigation across the full Quran. Choose from 60+ world-renowned qaris with translations in 40+ languages.',
  },
  {
    icon: 'mic',
    title: 'Nasheeds',
    sub: 'Vocal-first · 4,200+ tracks',
    body: 'Modern and traditional nasheeds from across the Muslim world. Acapella, choral, instrumental-free — always.',
  },
  {
    icon: 'podcasts',
    title: 'Podcasts',
    sub: 'Lectures · 320 shows',
    body: 'Curated Islamic podcasts, scholarly lectures, and weekly reflections. Download for the commute.',
  },
  {
    icon: 'graphic_eq',
    title: 'Soundscapes',
    sub: 'Ambient · 180 scenes',
    body: 'Mecca at dawn. Rain on a Fez rooftop. Adhan through a courtyard. Audio for presence and peace.',
  },
  {
    icon: 'family_restroom',
    title: 'Kids',
    sub: 'Safe · 600+ tracks',
    body: 'Songs, stories, and recitations for young listeners. Ad-free, curated, built for growing minds.',
  },
  {
    icon: 'library_music',
    title: 'Scholars',
    sub: 'Reference · 900+ items',
    body: 'Rare recordings, classical tafseer, Fiqh study material — at research-grade audio quality.',
  },
];

export default function ContentCategories() {
  return (
    <section className="py-16 md:py-24 px-5 md:px-10 border-t border-outline-variant">
      <div className="max-w-[1200px] mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-80px' }}
          transition={{ duration: 0.4 }}
          className="mb-12 md:mb-16"
        >
          <p className="section-label mb-4">The library</p>
          <div className="md:flex md:items-end md:justify-between gap-10">
            <h2 className="heading-lg max-w-[480px] mb-4 md:mb-0">
              Six worlds.{' '}
              <span className="text-on-surface-variant font-light italic">One library.</span>
            </h2>
            <p className="body-lg max-w-md">
              From the Quran to the morning nasheed to a deep-focus ambient track — Meliqo holds the full
              spectrum of halal audio.
            </p>
          </div>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 md:gap-5">
          {categories.map((c, i) => (
            <motion.article
              key={c.title}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-40px' }}
              transition={{ duration: 0.3, delay: i * 0.03 }}
              className={`bg-black/30 border border-outline-variant p-6 md:p-8 hover:border-white/20 transition-all ${
                i === 0 || i === 5 ? 'md:col-span-1' : ''
              }`}
            >
              <div className="flex items-start justify-between mb-4">
                <span className="material-symbols-outlined text-white text-2xl">{c.icon}</span>
                <span className="text-[10px] font-semibold uppercase tracking-widest text-on-surface-variant">
                  {c.sub}
                </span>
              </div>
              <h3 className="text-xl md:text-2xl font-bold text-white mb-3 tracking-tight">
                {c.title}
              </h3>
              <p className="text-sm text-on-surface-variant leading-relaxed">{c.body}</p>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
}
