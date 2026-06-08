import { motion } from 'framer-motion';

const platforms = [
  {
    icon: 'phone_iphone',
    name: 'iOS',
    sub: 'App Store',
    status: 'Coming soon',
    cta: 'Join waitlist',
  },
  {
    icon: 'android',
    name: 'Android',
    sub: 'Google Play',
    status: 'Open beta',
    cta: 'Download APK',
  },
  {
    icon: 'language',
    name: 'Web',
    sub: 'meliqo.app',
    status: 'Live now',
    cta: 'Open web app',
  },
  {
    icon: 'watch',
    name: 'Wear OS',
    sub: 'Coming soon',
    status: 'In development',
    cta: 'Get notified',
  },
];

export default function Download() {
  return (
    <section className="py-16 md:py-24 px-5 md:px-10 border-t border-outline-variant bg-black/40 backdrop-blur-sm">
      <div className="max-w-[1200px] mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-80px' }}
          transition={{ duration: 0.7 }}
          className="text-center mb-12 md:mb-16"
        >
          <span className="block uppercase tracking-[0.25em] text-[11px] font-semibold text-white/80 mb-3">
            Pick your device
          </span>
          <h2
            className="text-3xl md:text-5xl font-extrabold text-white tracking-tight mb-4"
            style={{ letterSpacing: '-0.02em' }}
          >
            Available everywhere you listen.
          </h2>
          <p className="text-on-surface-variant text-sm md:text-base max-w-xl mx-auto">
            Your library follows you across every device, with seamless sync and full
            offline support on the Premium tier.
          </p>
        </motion.div>

        <div className="grid grid-cols-2 lg:grid-cols-4 gap-px bg-outline-variant">
          {platforms.map((p, i) => (
            <motion.a
              key={p.name}
              href="/downloads.html"
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-40px' }}
              transition={{ duration: 0.6, delay: i * 0.08 }}
              whileHover={{ y: -4 }}
              className="group bg-black p-6 md:p-8 flex flex-col items-center text-center hover:bg-surface-container transition-all"
            >
              <span
                className="material-symbols-outlined text-white text-4xl md:text-5xl mb-4 group-hover:scale-110 transition-transform"
                style={{ fontVariationSettings: "'FILL' 0, 'wght' 300" }}
              >
                {p.icon}
              </span>
              <h3 className="text-lg md:text-xl font-bold text-white mb-1 tracking-tight">
                {p.name}
              </h3>
              <p className="text-xs text-on-surface-variant uppercase tracking-widest font-semibold mb-3">
                {p.sub}
              </p>
              <span
                className={`text-[10px] uppercase tracking-widest font-bold mb-4 px-2 py-0.5 border ${
                  p.status === 'Live now'
                    ? 'border-white text-white'
                    : p.status === 'Open beta'
                    ? 'border-white/60 text-white/80'
                    : 'border-outline-variant text-on-surface-variant'
                }`}
              >
                {p.status}
              </span>
              <span className="text-xs font-semibold uppercase tracking-widest text-white mt-auto group-hover:underline">
                {p.cta} →
              </span>
            </motion.a>
          ))}
        </div>
      </div>
    </section>
  );
}
