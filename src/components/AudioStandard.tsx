import { motion } from 'framer-motion';

const principles = [
  {
    icon: 'mic',
    title: 'Vocals-first',
    body: 'The human voice leads. Studio acapella, spoken word, live sessions, choral arrangements. Every production centres on what the voice can do alone.',
  },
  {
    icon: 'auto_stories',
    title: 'Reference masters',
    body: 'Albums from world-renowned artists at the highest available quality. Clean sources, complete liner notes and credits — licensed lossless when it exists.',
  },
  {
    icon: 'verified_user',
    title: 'Every track vetted',
    body: 'A curator panel reviews mastering, metadata, and sourcing. Nothing slips through. If it does not pass, it does not publish — no exceptions.',
  },
  {
    icon: 'language',
    title: '35+ languages',
    body: 'Arabic, Urdu, Malayalam, Turkish, Bahasa, English, Swahili, and more. Music speaks in many tongues; so does our library.',
  },
  {
    icon: 'spatial_audio',
    title: 'Immersive staging',
    body: 'Binaural and spatial mixes place the artist in the room with you. Close your eyes and you are front row, in the studio, in the moment.',
  },
  {
    icon: 'auto_awesome',
    title: 'No grey areas',
    body: 'No low-bitrate rips dressed up as premium audio. No ambiguous labelling. Every release is tagged with its true quality, categorised, and transparent.',
  },
];

const tags = [
  'Opus 256', 'Lyrics vetted', 'Quality-checked',
  'Family-safe', 'Studio sourced', 'Live recordings',
  'Spatial mixes', 'Transparent metadata',
];

export default function AudioStandard() {
  return (
    <section
      id="standard"
      className="relative py-16 md:py-24 px-5 md:px-10 overflow-hidden"
    >
      <div
        aria-hidden
        className="absolute inset-0 opacity-20 pointer-events-none"
        style={{
          background:
            'radial-gradient(ellipse 70% 50% at 30% 0%, rgba(255,255,255,0.03), transparent 70%)',
        }}
      />
      <div className="max-w-[1200px] mx-auto relative">
        <div className="md:flex md:items-start md:justify-between gap-16 mb-12 md:mb-16">
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: '-80px' }}
            transition={{ duration: 0.4 }}
            className="md:w-2/5 mb-8 md:mb-0"
          >
            <p className="section-label mb-4">Curated experience</p>
            <h2 className="heading-lg leading-[1.05] mb-5">
              The Meliqo Audio Standard.
            </h2>
            <p className="body-lg">
              Every track on Meliqo passes through a two-stage filter: curation review
              and audio engineering. If it compromises your ears or your values, it does
              not belong here.
            </p>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: '-80px' }}
            transition={{ duration: 0.4, delay: 0.06 }}
            className="md:w-1/2"
          >
            <p className="body-lg mb-5">
              Curated albums, live sessions, ambient soundscapes — all vetted through a lens
              that honours the craft of recording without sacrificing modern production values.
            </p>
            <p className="body-sm">
              Our panel is made of people who listen critically every day, master audio for a
              living, and believe your playlist should feel like an extension of your taste — not
              an algorithmic guess.
            </p>
          </motion.div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 md:gap-5 mb-12 md:mb-16">
          {principles.map((p, i) => (
            <motion.div
              key={p.title}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-40px' }}
              transition={{ duration: 0.35, delay: i * 0.04 }}
              className="bg-black/40 border border-outline-variant p-6 md:p-7 hover:border-white/20 transition-colors"
            >
              <div className="flex items-center gap-3 mb-4">
                <span className="material-symbols-outlined text-white text-xl">{p.icon}</span>
                <h3 className="text-base font-bold text-white tracking-tight">{p.title}</h3>
              </div>
              <p className="text-sm text-on-surface-variant leading-relaxed">{p.body}</p>
            </motion.div>
          ))}
        </div>

        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-40px' }}
          transition={{ duration: 0.35 }}
        >
          <p className="text-xs font-semibold uppercase tracking-widest text-white mb-4">
            Every release labelled
          </p>
          <div className="flex flex-wrap gap-2">
            {tags.map((tag, i) => (
              <motion.span
                key={tag}
                initial={{ opacity: 0, scale: 0.9 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ duration: 0.2, delay: i * 0.02 }}
                className="px-3 py-1.5 border border-outline-variant text-xs text-on-surface-variant font-medium hover:border-white hover:text-white transition-colors cursor-default"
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
