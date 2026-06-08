import { motion } from 'framer-motion';

const testimonials = [
  {
    name: 'Yusuf Rahman',
    role: 'Designer · London',
    quote:
      'The first streaming app that does not feel like a compromise. The interface gets out of the way and the audio is genuinely stunning.',
    rating: 5,
  },
  {
    name: 'Aisha Siddiqui',
    role: 'Student · Karachi',
    quote:
      'Meliqo replaced three apps for me. The Quran recitations are crystal clear, and I love the curated nasheed collections during my commute.',
    rating: 5,
  },
  {
    name: 'Omar Diallo',
    role: 'Developer · Dakar',
    quote:
      'Switched from a mainstream platform and never looked back. The privacy stance is real, not marketing. And the focus mode is a game-changer.',
    rating: 5,
  },
];

export default function Testimonials() {
  return (
    <section className="py-16 md:py-24 px-5 md:px-10 border-t border-outline-variant">
      <div className="max-w-[1200px] mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-80px' }}
          transition={{ duration: 0.7 }}
          className="text-center mb-12 md:mb-16"
        >
          <span className="block uppercase tracking-[0.25em] text-[11px] font-semibold text-white/80 mb-3">
            Loved by listeners
          </span>
          <h2
            className="text-3xl md:text-5xl font-extrabold text-white tracking-tight"
            style={{ letterSpacing: '-0.02em' }}
          >
            What people are saying.
          </h2>
        </motion.div>

        <div className="grid md:grid-cols-3 gap-px bg-outline-variant">
          {testimonials.map((t, i) => (
            <motion.div
              key={t.name}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-40px' }}
              transition={{ duration: 0.7, delay: i * 0.1 }}
              className="bg-black p-7 md:p-8 flex flex-col"
            >
              <div className="flex gap-0.5 mb-5">
                {Array.from({ length: t.rating }).map((_, j) => (
                  <span
                    key={j}
                    className="material-symbols-outlined text-white text-lg"
                    style={{ fontVariationSettings: "'FILL' 1, 'wght' 500" }}
                  >
                    star
                  </span>
                ))}
              </div>
              <p className="text-base md:text-lg text-white leading-relaxed mb-6 flex-1">
                "{t.quote}"
              </p>
              <div className="flex items-center gap-3 pt-5 border-t border-outline-variant">
                <div className="w-10 h-10 rounded-full bg-gradient-to-br from-white to-on-surface-variant flex items-center justify-center text-black font-bold text-sm">
                  {t.name
                    .split(' ')
                    .map((n) => n[0])
                    .join('')}
                </div>
                <div>
                  <p className="text-sm font-semibold text-white">{t.name}</p>
                  <p className="text-xs text-on-surface-variant">{t.role}</p>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
