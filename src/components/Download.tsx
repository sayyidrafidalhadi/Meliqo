import { motion } from 'framer-motion';

const platforms = [
  { icon: 'phone_iphone', name: 'iOS', sub: 'App Store', status: 'Coming soon', cta: 'Notify me' },
  { icon: 'android', name: 'Android', sub: 'Google Play', status: 'Coming soon', cta: 'Notify me' },
  { icon: 'language', name: 'Web', sub: 'meliqo.qorvode.co.in', status: 'Coming soon', cta: 'Notify me' },
  { icon: 'watch', name: 'Wear OS', sub: 'Coming soon', status: 'Coming soon', cta: 'Notify me' },
  { icon: 'computer', name: 'Linux', sub: 'Coming soon', status: 'Coming soon', cta: 'Notify me' },
  { icon: 'terminal', name: 'CLI', sub: 'Coming soon', status: 'Coming soon', cta: 'Notify me' },
];

export default function Download() {
  return (
    <section className="py-16 md:py-24 px-5 md:px-10">
      <div className="max-w-[1200px] mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-80px' }}
          transition={{ duration: 0.4 }}
          className="mb-12 md:mb-16"
        >
          <p className="section-label mb-4">Pick your device</p>
          <div className="md:flex md:items-end md:justify-between gap-10">
            <h2 className="heading-lg max-w-[420px] mb-4 md:mb-0">
              Available everywhere you listen.
            </h2>
            <p className="body-lg max-w-sm">
              Your library follows you across every device with seamless sync.
            </p>
          </div>
        </motion.div>

        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-px bg-outline-variant">
          {platforms.map((p, i) => (
            <motion.a
              key={p.name}
              href="/downloads.html"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-30px' }}
              transition={{ duration: 0.3, delay: i * 0.03 }}
              className="bg-black p-6 md:p-8 flex flex-col items-center text-center hover:bg-surface-container transition-all"
            >
              <span
                className="material-symbols-outlined text-white text-3xl md:text-4xl mb-4"
                style={{ fontVariationSettings: "'FILL' 0, 'wght' 250" }}
              >
                {p.icon}
              </span>
              <h3 className="text-base md:text-lg font-bold text-white mb-1 tracking-tight">
                {p.name}
              </h3>
              <p className="text-[10px] text-on-surface-variant uppercase tracking-widest font-semibold mb-3">
                {p.sub}
              </p>
              <span className="text-[10px] uppercase tracking-widest font-medium mb-3 px-2 py-0.5 border border-outline-variant text-on-surface-variant">
                {p.status}
              </span>
              <span className="text-[10px] font-semibold uppercase tracking-widest text-white mt-auto">
                {p.cta} →
              </span>
            </motion.a>
          ))}
        </div>
      </div>
    </section>
  );
}
