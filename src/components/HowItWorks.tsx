import { motion } from 'framer-motion';

const steps = [
  {
    n: '01',
    icon: 'person_add',
    title: 'Create your account',
    body: 'Sign up in seconds with email or your favourite social account. No credit card required.',
  },
  {
    n: '02',
    icon: 'tune',
    title: 'Choose your vibe',
    body: 'Pick the genres, scholars, and reciters that move you. Meliqo curates a stream tailored to you.',
  },
  {
    n: '03',
    icon: 'headphones',
    title: 'Press play & focus',
    body: 'Stream instantly in lossless quality, or download for offline. Your library syncs across every device.',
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
          transition={{ duration: 0.7 }}
          className="text-center mb-12 md:mb-16"
        >
          <span className="block uppercase tracking-[0.25em] text-[11px] font-semibold text-white/80 mb-3">
            How it works
          </span>
          <h2
            className="text-3xl md:text-5xl font-extrabold text-white tracking-tight"
            style={{ letterSpacing: '-0.02em' }}
          >
            Three steps. <span className="text-on-surface-variant">Zero noise.</span>
          </h2>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-px bg-outline-variant">
          {steps.map((s, i) => (
            <motion.div
              key={s.n}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-60px' }}
              transition={{ duration: 0.7, delay: i * 0.12 }}
              className="group relative bg-black p-8 md:p-10 hover:bg-surface-container transition-colors"
            >
              <div className="flex items-center justify-between mb-6">
                <span className="text-5xl md:text-6xl font-extrabold text-outline tracking-tighter" style={{ fontVariantNumeric: 'tabular-nums' }}>
                  {s.n}
                </span>
                <span className="material-symbols-outlined text-white text-3xl group-hover:scale-110 transition-transform">
                  {s.icon}
                </span>
              </div>
              <h3 className="text-xl md:text-2xl font-bold text-white mb-3 tracking-tight">
                {s.title}
              </h3>
              <p className="text-sm md:text-base text-on-surface-variant leading-relaxed">
                {s.body}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
