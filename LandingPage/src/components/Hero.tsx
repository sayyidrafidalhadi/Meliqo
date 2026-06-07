import { motion, useScroll, useTransform } from 'framer-motion';

export default function Hero() {
  const { scrollY } = useScroll();
  const y1 = useTransform(scrollY, [0, 800], [0, 120]);
  const y2 = useTransform(scrollY, [0, 800], [0, 60]);
  const opacity = useTransform(scrollY, [0, 600], [1, 0]);

  return (
    <section
      id="hero"
      className="relative min-h-[88vh] flex flex-col justify-center items-start px-5 md:px-10 py-16 md:py-20 overflow-hidden"
    >
      <div
        aria-hidden
        className="absolute inset-0 z-0 opacity-20 grayscale bg-center bg-cover"
        style={{ backgroundImage: "url('/wave-pattern.png')" }}
      />
      <motion.div
        aria-hidden
        style={{ y: y1, opacity }}
        className="absolute inset-0 z-10"
      >
        <div
          className="absolute inset-0"
          style={{
            background:
              'linear-gradient(180deg, rgba(0,0,0,0.2) 0%, rgba(0,0,0,0.95) 100%)',
          }}
        />
      </motion.div>

      <div className="relative z-20 max-w-[760px]">
        <motion.span
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.05 }}
          className="inline-flex items-center gap-2 uppercase tracking-[0.25em] text-[11px] font-semibold mb-5 text-white/80"
        >
          <span className="w-1.5 h-1.5 rounded-full bg-white animate-pulse" />
          Digital Purity
        </motion.span>

        <motion.h1
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.9, ease: [0.16, 1, 0.3, 1] }}
          className="font-extrabold text-white mb-5 leading-[1.02] text-4xl sm:text-5xl md:text-6xl lg:text-7xl"
          style={{ letterSpacing: '-0.03em' }}
        >
          Pure Audio.
          <br />
          Deep Focus.
        </motion.h1>

        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.9, delay: 0.15, ease: [0.16, 1, 0.3, 1] }}
          className="text-on-surface-variant text-base md:text-lg mb-8 max-w-[560px] leading-relaxed"
        >
          The next generation of sound curation. Halal music, immersive soundscapes, and
          ultra-high fidelity audio delivered through an absolute minimalist interface.
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.9, delay: 0.3, ease: [0.16, 1, 0.3, 1] }}
          className="flex flex-col sm:flex-row gap-3 w-full sm:w-auto mb-10"
        >
          <a
            href="#cta"
            className="group bg-white text-black font-bold px-7 py-3.5 text-sm uppercase tracking-widest active:scale-95 transition-all text-center flex items-center justify-center gap-2 hover-invert"
          >
            Start Listening
            <span className="material-symbols-outlined text-base group-hover:translate-x-1 transition-transform">
              arrow_forward
            </span>
          </a>
          <a
            href="#pricing"
            className="border border-white/30 text-white font-bold px-7 py-3.5 text-sm uppercase tracking-widest hover:bg-white hover:text-black transition-all text-center"
          >
            Explore Premium
          </a>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.9, delay: 0.45, ease: [0.16, 1, 0.3, 1] }}
          className="flex flex-wrap items-center gap-x-6 gap-y-3 text-xs text-on-surface-variant"
        >
          <div className="flex items-center gap-2">
            <div className="flex -space-x-1">
              {[0, 1, 2, 3].map((i) => (
                <div
                  key={i}
                  className="w-6 h-6 rounded-full border-2 border-black bg-gradient-to-br from-white to-on-surface-variant"
                  style={{ zIndex: 4 - i }}
                />
              ))}
            </div>
            <span>
              Loved by <span className="text-white font-semibold">50,000+</span> listeners
            </span>
          </div>
          <div className="flex items-center gap-1.5">
            {[0, 1, 2, 3, 4].map((i) => (
              <span key={i} className="material-symbols-outlined text-white text-base" style={{ fontVariationSettings: "'FILL' 1, 'wght' 600" }}>
                star
              </span>
            ))}
            <span className="ml-1">4.9 rating</span>
          </div>
        </motion.div>
      </div>

      <motion.div
        style={{ y: y2 }}
        className="hidden lg:flex absolute right-10 bottom-10 z-20 flex-col gap-2"
      >
        {['Lofi Nasheeds', 'Quran Hi-Res', 'Spiritual Talks'].map((t, i) => (
          <motion.div
            key={t}
            initial={{ opacity: 0, x: 40 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.6 + i * 0.15, duration: 0.7 }}
            className="glass-dark px-4 py-2.5 flex items-center gap-3 w-56"
          >
            <span className="material-symbols-outlined text-white text-base">
              {i === 0 ? 'graphic_eq' : i === 1 ? 'auto_stories' : 'podcasts'}
            </span>
            <div className="flex-1 min-w-0">
              <p className="text-xs font-semibold text-white truncate">{t}</p>
              <div className="h-0.5 bg-white/10 mt-1.5 overflow-hidden">
                <motion.div
                  initial={{ width: 0 }}
                  animate={{ width: `${30 + i * 20}%` }}
                  transition={{ delay: 1 + i * 0.2, duration: 1 }}
                  className="h-full bg-white"
                />
              </div>
            </div>
          </motion.div>
        ))}
      </motion.div>
    </section>
  );
}
