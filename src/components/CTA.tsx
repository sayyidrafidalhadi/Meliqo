import { motion } from 'framer-motion';

export default function CTA() {
  return (
    <section
      id="cta"
      className="relative py-20 md:py-28 px-5 md:px-10 text-center overflow-hidden"
    >
      <div
        aria-hidden
        className="absolute inset-0 opacity-30 pointer-events-none"
        style={{
          background:
            'radial-gradient(ellipse 60% 60% at 50% 50%, rgba(255,255,255,0.05), transparent 70%)',
        }}
      />
      <div
        aria-hidden
        className="absolute inset-0 opacity-10 pointer-events-none bg-center bg-cover"
        style={{ backgroundImage: "url('/wave-pattern.png')" }}
      />
      <div className="relative z-10 max-w-3xl mx-auto">
        <motion.span
          initial={{ opacity: 0, y: 12 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-60px' }}
          transition={{ duration: 0.35 }}
          className="section-label mb-6 inline-block"
        >
          v1.0.0-rc — out now · Official Jan 1, 2027
        </motion.span>
        <motion.h2
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-60px' }}
          transition={{ duration: 0.45 }}
          className="heading-xl mb-5"
        >
          Your music,
          <br />
          refracted.
        </motion.h2>
        <motion.p
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-60px' }}
          transition={{ duration: 0.4, delay: 0.06 }}
          className="body-lg mb-10 max-w-lg mx-auto"
        >
          Free for Android phones and TVs. No ads, no tracking, no account needed —
          installed in under a minute. Official release Jan 1, 2027 on Android;
          Feb 1, 2027 on Mac, Windows &amp; Linux.
        </motion.p>
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-60px' }}
          transition={{ duration: 0.4, delay: 0.1 }}
        >
          <a
            href="https://github.com/sayyidrafidalhadi/Meliqo/releases/download/v1.0.0-rc/meliqo-1.0.0-rc-universal.apk"
            className="inline-flex items-center gap-2 bg-white text-black font-semibold px-8 py-4 text-xs uppercase tracking-widest hover:opacity-90 transition-opacity"
          >
            Download the RC APK
            <span className="material-symbols-outlined text-base">arrow_forward</span>
          </a>
        </motion.div>
      </div>
    </section>
  );
}
