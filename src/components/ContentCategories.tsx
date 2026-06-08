import { motion } from 'framer-motion';

const categories = [
  {
    icon: 'auto_stories',
    title: 'Quran',
    sub: 'Recitations in Hi-Res',
    body: 'Verse-by-verse navigation across the full Quran. Choose from 60+ world-renowned qaris with translations in 40+ languages.',
    count: '114 surahs',
  },
  {
    icon: 'mic',
    title: 'Nasheeds',
    sub: 'Vocal-first spiritual',
    body: 'Modern and traditional nasheeds from across the Muslim world. Acapella, choral, and instrumental-free productions only.',
    count: '4,200+ tracks',
  },
  {
    icon: 'podcasts',
    title: 'Podcasts',
    sub: 'Lectures & reflections',
    body: 'Curated Islamic podcasts, scholar lectures, and weekly reflections. Download for the commute, listen at your pace.',
    count: '320 shows',
  },
  {
    icon: 'graphic_eq',
    title: 'Soundscapes',
    sub: 'Ambient focus',
    body: 'Mecca at dawn. Rain on a tin roof in Fez. Adhan echoing through a courtyard. Sounds for presence, focus, and rest.',
    count: '180 scenes',
  },
  {
    icon: 'family_restroom',
    title: 'For Kids',
    sub: 'Values through sound',
    body: 'Songs, stories, and recitations designed for the youngest listeners. Safe by default, ad-free forever.',
    count: '600+ tracks',
  },
  {
    icon: 'library_music',
    title: 'For Scholars',
    sub: 'Research-grade audio',
    body: 'Rare recordings, classical tafseer lectures, and Fiqh study material at reference quality.',
    count: '900+ items',
  },
];

export default function ContentCategories() {
  return (
    <section className="py-16 md:py-24 px-5 md:px-10">
      <div className="max-w-[1200px] mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-80px' }}
          transition={{ duration: 0.7 }}
          className="flex flex-col md:flex-row md:items-end md:justify-between gap-6 mb-10 md:mb-14"
        >
          <div>
            <span className="block uppercase tracking-[0.25em] text-[11px] font-semibold text-white/80 mb-3">
              The library
            </span>
            <h2
              className="text-3xl md:text-5xl font-extrabold text-white tracking-tight max-w-xl"
              style={{ letterSpacing: '-0.02em' }}
            >
              Six worlds. One library.
            </h2>
          </div>
          <p className="text-on-surface-variant text-sm md:text-base max-w-md">
            From the Quran to the morning nasheed to a deep-focus ambient track — Meliqo
            holds the full spectrum of halal audio.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-px bg-outline-variant">
          {categories.map((c, i) => (
            <motion.article
              key={c.title}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-40px' }}
              transition={{ duration: 0.6, delay: (i % 3) * 0.08 }}
              whileHover={{ y: -2 }}
              className="group bg-black p-7 md:p-8 hover:bg-surface-container transition-all cursor-pointer"
            >
              <div className="flex items-start justify-between mb-5">
                <span
                  className="material-symbols-outlined text-white text-3xl md:text-4xl group-hover:scale-110 transition-transform"
                  style={{ fontVariationSettings: "'FILL' 0, 'wght' 300" }}
                >
                  {c.icon}
                </span>
                <span className="text-[10px] uppercase tracking-widest text-on-surface-variant font-semibold">
                  {c.count}
                </span>
              </div>
              <h3 className="text-xl md:text-2xl font-bold text-white mb-1 tracking-tight">
                {c.title}
              </h3>
              <p className="text-xs text-on-surface-variant uppercase tracking-widest font-semibold mb-4">
                {c.sub}
              </p>
              <p className="text-sm text-on-surface-variant leading-relaxed">{c.body}</p>
              <div className="mt-6 flex items-center gap-1.5 text-xs font-semibold uppercase tracking-widest text-white opacity-0 group-hover:opacity-100 transition-opacity">
                Explore
                <span className="material-symbols-outlined text-sm">arrow_forward</span>
              </div>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
}
