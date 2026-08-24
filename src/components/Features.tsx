import { motion } from 'framer-motion';
import type { ReactNode } from 'react';
import BorderGlow from './BorderGlow';

type Card = {
  icon: string;
  title: string;
  body: string;
  width: string;
  height: string;
  detail?: ReactNode;
  accent?: boolean;
};

const cards: Card[] = [
  {
    icon: 'graphic_eq',
    title: 'Quality at the core',
    body: 'Up to 256 kbps Opus streaming, tuned and verified by real engineers. Transparent quality on every device — with licensed lossless sources next on our roadmap.',
    width: 'md:col-span-2 md:row-span-2',
    height: 'min-h-[320px] md:min-h-[380px]',
    detail: (
      <div className="mt-5 flex items-end gap-0.5 h-14">
        {Array.from({ length: 48 }).map((_, i) => (
          <motion.div
            key={i}
            initial={{ height: '15%' }}
            whileInView={{ height: `${15 + Math.abs(Math.sin(i * 0.7)) * 85}%` }}
            viewport={{ once: false }}
            transition={{ duration: 0.6, delay: i * 0.008, repeat: Infinity, repeatType: 'reverse', ease: 'easeInOut' }}
            className="flex-1 bg-white/30"
          />
        ))}
      </div>
    ),
  },
  {
    icon: 'dark_mode',
    title: 'Void interface',
    body: 'True-black canvas. Every pixel intentional. The interface dissolves so only the sound remains.',
    width: 'md:col-span-1',
    height: 'min-h-[220px]',
  },
  {
    icon: 'auto_awesome',
    title: 'Ethical discovery',
    body: 'AI that learns your taste without tracking your data. Surfaces gems you would have missed — ethically, privately, precisely.',
    width: 'md:col-span-1 md:row-span-2',
    height: 'min-h-[320px] md:min-h-[380px]',
    detail: (
      <div className="mt-5 grid grid-cols-3 gap-2">
        {['album', 'graphic_eq', 'queue_music', 'library_music', 'spatial_audio', 'tune'].map((ic) => (
          <div key={ic} className="aspect-square border border-outline-variant flex items-center justify-center bg-black/20">
            <span className="material-symbols-outlined text-white/50 text-xl">{ic}</span>
          </div>
        ))}
      </div>
    ),
  },
  {
    icon: 'cloud_off',
    title: 'Offline, yours',
    body: 'Download anything. Keep it forever. Zero compromise on quality.',
    width: 'md:col-span-1',
    height: 'min-h-[220px]',
  },
  {
    icon: 'shield_lock',
    title: 'Private by design',
    body: 'No surveillance, no data brokers, no profiling. Your listening stays yours.',
    width: 'md:col-span-1',
    height: 'min-h-[220px]',
    accent: true,
  },
  {
    icon: 'devices',
    title: 'Every surface, one library',
    body: 'iOS, Android, Windows, Linux — pick up where you left off, on any device.',
    width: 'md:col-span-2',
    height: 'min-h-[220px]',
    detail: (
      <div className="mt-5 flex flex-wrap gap-3">
        {['smartphone', 'android', 'desktop_windows', 'terminal'].map((ic) => (
          <span key={ic} className="material-symbols-outlined text-white/60 text-2xl">{ic}</span>
        ))}
      </div>
    ),
  },
];

export default function Features() {
  return (
    <section id="features" className="py-16 md:py-24 px-5 md:px-10">
      <div className="max-w-[1200px] mx-auto">
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true, margin: '-80px' }}
          transition={{ duration: 0.4 }}
          className="mb-12 md:mb-16"
        >
          <p className="section-label mb-4">Engineered</p>
          <h2 className="heading-lg max-w-[400px]">
            Every detail, intentional.
          </h2>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-4 gap-4 md:gap-5">
          {cards.map((c, i) => {
            const card = (
              <motion.div
                key={c.title}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-40px' }}
                transition={{ duration: 0.35, delay: i * 0.04, ease: [0.16, 1, 0.3, 1] }}
                className={`${c.width} ${c.height} relative p-6 md:p-8 flex flex-col border transition-all duration-300 ${
                  c.accent
                    ? 'bg-white text-black border-white'
                    : 'bg-black/30 border-outline-variant hover:border-white/30'
                }`}
              >
                <span
                  className={`material-symbols-outlined text-3xl mb-4 ${
                    c.accent ? 'text-black' : 'text-white'
                  }`}
                  style={{ fontVariationSettings: "'FILL' 0, 'wght' 300" }}
                >
                  {c.icon}
                </span>
                <h3 className={`text-lg font-bold mb-2 tracking-tight ${
                  c.accent ? 'text-black' : 'text-white'
                }`}>
                  {c.title}
                </h3>
                <p className={`text-sm leading-relaxed flex-1 ${
                  c.accent ? 'text-black/70' : 'text-on-surface-variant'
                }`}>
                  {c.body}
                </p>
                {c.detail}
              </motion.div>
            );

            if (c.title === 'Quality at the core' || c.title === 'Ethical discovery') {
              return (
                <BorderGlow
                  key={c.title}
                  backgroundColor="#0a0a0a"
                  glowColor="160 60 50"
                  glowIntensity={0.7}
                  borderRadius={0}
                  glowRadius={24}
                  edgeSensitivity={28}
                  coneSpread={22}
                  colors={['#059669', '#10b981', '#34d399']}
                  fillOpacity={0.1}
                  className={`${c.width} ${c.height}`}
                >
                  {card}
                </BorderGlow>
              );
            }

            return card;
          })}
        </div>
      </div>
    </section>
  );
}
