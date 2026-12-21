import { motion, useScroll, useTransform } from 'framer-motion';
import LightRays from './LightRays';

export default function Hero() {
  const { scrollY } = useScroll();
  const y1 = useTransform(scrollY, [0, 800], [0, 160]);
  const opacity = useTransform(scrollY, [0, 500], [1, 0]);

  return (
    <section
      id="hero"
      className="relative min-h-screen flex flex-col justify-center px-5 md:px-10 overflow-hidden"
    >
      <div
        aria-hidden
        className="absolute inset-0 z-0 opacity-[0.07] bg-center bg-cover"
        style={{ backgroundImage: "url('/wave-pattern.png')" }}
      />
      <div aria-hidden className="absolute inset-0 z-[1] opacity-[0.15] mix-blend-screen">
        <LightRays
          raysOrigin="top-center"
          raysColor="#ffffff"
          raysSpeed={0.6}
          lightSpread={0.4}
          rayLength={0.8}
          fadeDistance={0.6}
          followMouse={true}
          mouseInfluence={0.05}
          noiseAmount={0.05}
          distortion={0.02}
        />
      </div>
      <motion.div
        aria-hidden
        style={{ y: y1, opacity }}
        className="absolute inset-0 z-10"
      >
        <div
          className="absolute inset-0"
          style={{
            background:
              'linear-gradient(180deg, rgba(0,0,0,0.15) 0%, rgba(0,0,0,0.98) 100%)',
          }}
        />
      </motion.div>

      <div className="relative z-20 max-w-[1200px] mx-auto w-full">
        <div className="lg:w-3/5">
          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.3, delay: 0.05 }}
            className="section-label mb-6"
          >
            Your music, refracted — v1.0.0-rc out now · Official Jan 1, 2027
          </motion.p>

          <motion.h1
            initial={{ opacity: 0, y: 32 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1], delay: 0.08 }}
            className="heading-xl mb-6"
          >
            Your music,
            <br />
            <span className="text-on-surface-variant font-light italic tracking-tight">
              refracted.
            </span>
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.4, delay: 0.15 }}
            className="body-lg max-w-[520px] mb-10"
          >
            A free YouTube Music app for Android phones and TVs. Lyrics that light
            up word by word, mixes made on your phone — no ads, no tracking. Try the
            v1.0.0-rc today — official release Jan 1, 2027 on Android, and
            Feb 1, 2027 on Mac, Windows &amp; Linux.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.35, delay: 0.2 }}
            className="flex flex-wrap gap-3 mb-12"
          >
            <a
              href="https://github.com/sayyidrafidalhadi/Meliqo/releases/download/v1.0.0-rc/meliqo-1.0.0-rc-universal.apk"
              className="bg-white text-black font-semibold px-6 py-3 text-xs uppercase tracking-widest hover:opacity-90 transition-opacity"
            >
              Download the RC APK — free
            </a>
            <a
              href="#features"
              className="border border-white/20 text-white font-semibold px-6 py-3 text-xs uppercase tracking-widest hover:bg-white hover:text-black transition-all"
            >
              See what it does
            </a>
          </motion.div>

          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.35, delay: 0.3 }}
            className="flex flex-wrap items-center gap-6 text-xs text-on-surface-variant"
          >
            <div className="flex items-center gap-2">
              <div className="flex -space-x-1.5">
                {[0, 1, 2, 3].map((i) => (
                  <div
                    key={i}
                    className="w-6 h-6 rounded-full border-2 border-black bg-gradient-to-br from-white to-zinc-500"
                    style={{ zIndex: 4 - i }}
                  />
                ))}
              </div>
              <span className="font-medium">
                <span className="text-white font-semibold">₹0</span> forever — no premium tier
              </span>
            </div>
            <span className="w-px h-4 bg-outline-variant" />
            <span className="font-medium">Android 8.0+ phones &amp; TVs</span>
            <span className="w-px h-4 bg-outline-variant" />
            <span className="font-medium">No ads · No tracking</span>
          </motion.div>
        </div>

        <motion.div
          style={{ y: y1 }}
          className="hidden lg:flex absolute right-0 top-1/4 flex-col gap-3"
        >
          {[
            { label: 'Canvas loops', pct: 82 },
            { label: 'DJ blends', pct: 68 },
            { label: 'In 31 languages', pct: 55 },
          ].map((item, i) => (
            <motion.div
              key={item.label}
              initial={{ opacity: 0, x: 40 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.35 + i * 0.06, duration: 0.35 }}
              className="bg-black/60 backdrop-blur-sm border border-outline-variant px-4 py-3 w-52"
            >
              <p className="text-xs font-semibold text-white tracking-wide mb-1.5">
                {item.label}
              </p>
              <div className="h-1 bg-outline-variant overflow-hidden">
                <motion.div
                  initial={{ width: 0 }}
                  animate={{ width: `${item.pct}%` }}
                  transition={{ delay: 0.5 + i * 0.08, duration: 0.6, ease: 'easeOut' }}
                  className="h-full bg-white"
                />
              </div>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
