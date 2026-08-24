import { motion } from 'framer-motion';

const categories = [
  {
    icon: 'graphic_eq',
    title: 'Music',
    sub: 'Curated · 8,000+ albums',
    body: 'Full-album listening at up to 256 kbps Opus, verified from clean sources. Licensed lossless masters are next on our roadmap.',
  },
  {
    icon: 'mic',
    title: 'Vocal & Acapella',
    sub: 'Voice-first · 4,200+ tracks',
    body: 'Modern and classic vocal performances from around the world. Acapella, choral, beatbox, and spoken word — pure voice.',
  },
  {
    icon: 'podcasts',
    title: 'Podcasts',
    sub: 'Talks · 320 shows',
    body: 'Curated podcasts, interviews, and weekly commentary across music, culture, and ideas. Download for the commute.',
  },
  {
    icon: 'auto_awesome',
    title: 'Soundscapes',
    sub: 'Ambient · 180 scenes',
    body: 'Rain on a Tokyo street at dawn. Waves on a rocky shore. A quiet library at midnight. Audio for presence and peace.',
  },
  {
    icon: 'family_restroom',
    title: 'Kids',
    sub: 'Safe · 600+ tracks',
    body: 'Songs, stories, and audiobooks for young listeners. Ad-free, curated, built for growing minds.',
  },
  {
    icon: 'library_music',
    title: 'Audiobooks',
    sub: 'Spoken word · 900+ titles',
    body: 'Fiction, non-fiction, and dramatised readings — narrated at research-grade audio quality.',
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
              From full albums to a deep-focus ambient track — Meliqo holds the full
              spectrum of high-fidelity audio.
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
