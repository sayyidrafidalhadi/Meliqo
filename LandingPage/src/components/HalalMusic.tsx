import { motion } from 'framer-motion';

const principles = [
  {
    icon: 'mic',
    title: 'Vocals-first',
    body: 'Production leans on the human voice. A cappella nasheeds, spoken word, and choral arrangements take the spotlight.',
  },
  {
    icon: 'auto_awesome',
    title: 'Ethically sourced',
    body: 'Every track is reviewed by a panel of curators for lyrical content, instrumentation, and spiritual intent.',
  },
  {
    icon: 'auto_stories',
    title: 'Quranic fidelity',
    body: 'Recitations from world-renowned qaris in lossless quality, with verse-by-verse navigation and translations.',
  },
  {
    icon: 'verified_user',
    title: 'No surprises',
    body: 'No remixed instrumentals disguised as halal. No grey areas. We label every release and tell you exactly what it is.',
  },
  {
    icon: 'language',
    title: 'Linguistic diversity',
    body: 'Arabic, Urdu, Malayalam, Turkish, Bahasa, English, Swahili — and 30+ more. Spirit speaks in every tongue.',
  },
  {
    icon: 'spatial_audio',
    title: 'Immersive mix',
    body: 'Binaural mixing brings the reciter into the room. Close your eyes and you are in the masjid.',
  },
];

const tags = [
  'Vocal-only',
  'Lyrics vetted',
  'Spiritual focus',
  'Family-friendly',
  'No synths',
  'No backbeats',
  'Live recordings',
  'Studio mastered',
];

export default function HalalMusic() {
  return (
    <section
      id="halal"
      className="relative py-16 md:py-24 px-5 md:px-10 border-y border-outline-variant overflow-hidden"
    >
      <div
        aria-hidden
        className="absolute inset-0 opacity-30 pointer-events-none"
        style={{
          background:
            'radial-gradient(ellipse 80% 50% at 50% 0%, rgba(255,255,255,0.04), transparent 70%)',
        }}
      />
      <div className="max-w-[1200px] mx-auto relative">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-80px' }}
          transition={{ duration: 0.7 }}
          className="grid lg:grid-cols-12 gap-10 lg:gap-16 items-start mb-12 md:mb-16"
        >
          <div className="lg:col-span-5">
            <span className="block uppercase tracking-[0.25em] text-[11px] font-semibold text-white/80 mb-3">
              Curated experience
            </span>
            <h2
              className="text-3xl md:text-5xl font-extrabold text-white tracking-tight leading-[1.05]"
              style={{ letterSpacing: '-0.02em' }}
            >
              The Halal Music Standard.
            </h2>
          </div>
          <div className="lg:col-span-7 lg:pt-2">
            <p className="text-on-surface-variant text-base md:text-lg leading-relaxed mb-5">
              Meliqo filters the noise. Access a world of soulful nasheeds, acoustic
              recitations, and ambient soundscapes that align with your values — without
              compromising on audio quality.
            </p>
            <p className="text-on-surface-variant text-base leading-relaxed">
              Our curation panel is built on a simple promise: every track should pass the
              test of a worshipper who reads the Quran, listens to the adhan, and wants
              their playlist to feel like an extension of both.
            </p>
          </div>
        </motion.div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-px bg-outline-variant mb-12 md:mb-16">
          {principles.map((p, i) => (
            <motion.div
              key={p.title}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-40px' }}
              transition={{ duration: 0.6, delay: (i % 3) * 0.08 }}
              className="group bg-black p-6 md:p-7 hover:bg-surface-container transition-colors"
            >
              <div className="flex items-center gap-3 mb-4">
                <span className="material-symbols-outlined text-white text-2xl" style={{ fontVariationSettings: "'FILL' 0, 'wght' 300" }}>
                  {p.icon}
                </span>
                <h3 className="text-base md:text-lg font-bold text-white tracking-tight">
                  {p.title}
                </h3>
              </div>
              <p className="text-sm text-on-surface-variant leading-relaxed">{p.body}</p>
            </motion.div>
          ))}
        </div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-40px' }}
          transition={{ duration: 0.7 }}
          className="border-t border-outline-variant pt-8"
        >
          <div className="flex items-center gap-3 mb-5">
            <span className="material-symbols-outlined text-white text-xl" style={{ fontVariationSettings: "'FILL' 1, 'wght' 300" }}>
              check_circle
            </span>
            <span className="text-xs md:text-sm font-semibold uppercase tracking-widest text-white">
              Every release is labelled
            </span>
          </div>
          <div className="flex flex-wrap gap-2">
            {tags.map((tag, i) => (
              <motion.span
                key={tag}
                initial={{ opacity: 0, scale: 0.9 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ duration: 0.4, delay: i * 0.04 }}
                whileHover={{ scale: 1.05 }}
                className="px-3 py-1.5 border border-outline-variant text-xs text-white font-medium hover:border-white hover:bg-white hover:text-black transition-all cursor-default"
              >
                {tag}
              </motion.span>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
}
