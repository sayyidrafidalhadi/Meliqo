import { motion } from 'framer-motion';
import type { ReactNode } from 'react';

const cards: {
  icon: string;
  title: string;
  body: string;
  span: string;
  detail: ReactNode;
  invertOnHover?: boolean;
}[] = [
  {
    icon: 'graphic_eq',
    title: 'Lossless Audio Stream',
    body: '24-bit / 192kHz studio-grade streaming that captures every breath, every resonance, every silence between notes.',
    span: 'md:col-span-8',
    detail: (
      <div className="mt-6 flex items-end gap-1 h-12">
        {Array.from({ length: 32 }).map((_, i) => (
          <motion.div
            key={i}
            initial={{ height: '20%' }}
            whileInView={{ height: `${20 + Math.abs(Math.sin(i * 0.5)) * 80}%` }}
            viewport={{ once: false }}
            transition={{ duration: 1.2, delay: i * 0.02, repeat: Infinity, repeatType: 'reverse', ease: 'easeInOut' }}
            className="flex-1 bg-white/40"
          />
        ))}
      </div>
    ),
  },
  {
    icon: 'dark_mode',
    title: 'Void Interface',
    body: 'A true-black canvas. Every pixel is intentional, every interaction precise.',
    span: 'md:col-span-4',
    detail: (
      <div className="mt-6 flex flex-col gap-2">
        <div className="h-px w-full bg-outline-variant" />
        <div className="h-px w-3/4 bg-outline-variant" />
        <div className="h-px w-1/2 bg-outline-variant" />
        <div className="mt-3 flex items-center gap-2 text-xs text-on-surface-variant font-mono">
          <span className="w-1.5 h-1.5 rounded-full bg-white" />
          00:00 / 04:32
        </div>
      </div>
    ),
  },
  {
    icon: 'auto_awesome',
    title: 'Intelligent Discovery',
    body: 'Ethical AI learns your aesthetic without tracking your soul. It surfaces the gems you would have missed.',
    span: 'md:col-span-5',
    detail: (
      <div className="mt-6 grid grid-cols-3 gap-2">
        {['album', 'graphic_eq', 'queue_music', 'library_music', 'spatial_audio', 'multitrack_audio'].map(
          (ic, i) => (
            <motion.div
              key={ic}
              whileHover={{ scale: 1.05 }}
              transition={{ type: 'spring', stiffness: 400, damping: 20 }}
              className="aspect-square border border-outline-variant flex items-center justify-center"
            >
              <span
                className="material-symbols-outlined text-white/60"
                style={{ fontVariationSettings: "'FILL' 0, 'wght' 300" }}
              >
                {ic}
              </span>
            </motion.div>
          )
        )}
      </div>
    ),
  },
  {
    icon: 'cloud_off',
    title: 'Offline Anywhere',
    body: 'Take your library anywhere. Zero compromise on quality or privacy.',
    span: 'md:col-span-3',
    detail: (
      <div className="mt-6 space-y-2">
        <div className="flex justify-between text-xs uppercase tracking-widest font-semibold">
          <span className="text-on-surface-variant">Synced</span>
          <span className="text-white">Ready</span>
        </div>
        <div className="h-1 bg-outline-variant overflow-hidden">
          <motion.div
            initial={{ width: 0 }}
            whileInView={{ width: '100%' }}
            viewport={{ once: true }}
            transition={{ duration: 1.2, delay: 0.2 }}
            className="h-full bg-white"
          />
        </div>
      </div>
    ),
  },
  {
    icon: 'verified',
    title: 'Halal Guarantee',
    body: 'Every track vetted against strict Islamic guidelines. No surprises, no compromises.',
    span: 'md:col-span-4',
    detail: null,
    invertOnHover: true,
  },
  {
    icon: 'devices',
    title: 'Ecosystem Harmony',
    body: 'iOS, Android, Web, CarPlay, AirPlay, Wear OS — pick up exactly where you left off.',
    span: 'md:col-span-4',
    detail: (
      <div className="mt-6 flex flex-wrap gap-3">
        {['smartphone', 'laptop', 'watch', 'directions_car', 'tv'].map((ic) => (
          <span
            key={ic}
            className="material-symbols-outlined text-white/70 text-2xl"
            style={{ fontVariationSettings: "'FILL' 0, 'wght' 300" }}
          >
            {ic}
          </span>
        ))}
      </div>
    ),
  },
  {
    icon: 'shield_lock',
    title: 'Private by Design',
    body: 'No surveillance ads. No data brokers. Your habits stay on your device.',
    span: 'md:col-span-4',
    detail: null,
  },
];

export default function Features() {
  return (
    <section id="features" className="py-16 md:py-24 px-5 md:px-10 bg-black/40 backdrop-blur-sm">
      <div className="max-w-[1200px] mx-auto">
        <motion.div
          initial={{ opacity: 0, x: -16 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true, margin: '-80px' }}
          transition={{ duration: 0.7 }}
          className="mb-10 md:mb-14 pl-4 md:pl-5 border-l-4 border-white"
        >
          <span className="block uppercase tracking-[0.25em] text-[11px] font-semibold text-white/80 mb-2">
            Engineered for clarity
          </span>
          <h2
            className="text-2xl md:text-4xl font-extrabold text-white tracking-tight"
            style={{ letterSpacing: '-0.02em' }}
          >
            Every detail, intentional.
          </h2>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-12 gap-3 md:gap-4">
          {cards.map((c, i) => (
            <motion.div
              key={c.title}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-40px' }}
              transition={{ duration: 0.7, delay: (i % 4) * 0.08, ease: [0.16, 1, 0.3, 1] }}
              className={`${c.span} relative p-6 md:p-7 flex flex-col border border-outline-variant bg-black/30 min-h-[220px] md:min-h-[260px] group transition-all duration-300 ${
                c.invertOnHover
                  ? 'hover:bg-white hover:text-black hover:border-white'
                  : 'hover:border-white/40 hover:bg-black/50'
              }`}
            >
              <div className="flex items-start gap-4 flex-1">
                <span
                  className={`material-symbols-outlined text-3xl md:text-4xl flex-shrink-0 transition-colors ${
                    c.invertOnHover ? 'text-white group-hover:text-black' : 'text-white'
                  }`}
                  style={{ fontVariationSettings: "'FILL' 0, 'wght' 300" }}
                >
                  {c.icon}
                </span>
                <div className="flex-1 min-w-0">
                  <h3
                    className={`text-lg md:text-xl font-bold mb-2 tracking-tight ${
                      c.invertOnHover ? 'text-white group-hover:text-black' : 'text-white'
                    }`}
                  >
                    {c.title}
                  </h3>
                  <p
                    className={`text-sm leading-relaxed ${
                      c.invertOnHover ? 'text-on-surface-variant group-hover:text-black/70' : 'text-on-surface-variant'
                    }`}
                  >
                    {c.body}
                  </p>
                </div>
              </div>
              {c.detail}
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
