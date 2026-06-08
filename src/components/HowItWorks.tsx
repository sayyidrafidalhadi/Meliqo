import { motion } from 'framer-motion';

const steps = [
  {
    n: '01',
    title: 'Create your account',
    body: 'Sign up in seconds with email or your favourite social account. No credit card, no commitment — just pure audio from the first tap.',
    width: 'md:w-[30%]',
    offset: 'md:mt-8',
  },
  {
    n: '02',
    title: 'Tell us what moves you',
    body: 'Choose the genres, scholars, reciters, and soundscapes that resonate. Our engine builds a stream as unique as your spiritual practice.',
    width: 'md:w-[38%]',
    offset: '',
  },
  {
    n: '03',
    title: 'Press play, disappear',
    body: 'Stream instantly in lossless quality or download for offline. Your library, your playlists, your progress — synced across every device you own.',
    width: 'md:w-[28%]',
    offset: 'md:mt-16',
  },
];

export default function HowItWorks() {
  return (
    <section className="py-16 md:py-24 px-5 md:px-10">
      <div className="max-w-[1200px] mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-80px' }}
          transition={{ duration: 0.4 }}
          className="mb-14 md:mb-20"
        >
          <p className="section-label mb-4">How it works</p>
          <h2 className="heading-lg max-w-[500px]">
            Three movements.{' '}
            <span className="text-on-surface-variant font-light italic">One destination.</span>
          </h2>
        </motion.div>

        <div className="flex flex-col md:flex-row md:items-start gap-6 md:gap-0 md:justify-between">
          {steps.map((s, i) => (
            <motion.div
              key={s.n}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-60px' }}
              transition={{ duration: 0.4, delay: i * 0.08, ease: [0.16, 1, 0.3, 1] }}
              className={`${s.width} ${s.offset} md:px-4`}
            >
              <span className="block text-6xl md:text-7xl font-black text-outline tracking-tighter mb-4" style={{ fontVariantNumeric: 'tabular-nums' }}>
                {s.n}
              </span>
              <h3 className="text-xl md:text-2xl font-bold text-white mb-3 tracking-tight">
                {s.title}
              </h3>
              <p className="body-sm">
                {s.body}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
