import { motion } from 'framer-motion';

const freeFeatures = [
  { label: 'Standard Quality', value: '160 kbps' },
  { label: 'Ads', value: 'Minimal' },
  { label: 'Library', value: 'Full Access' },
  { label: 'Devices', value: '1 device' },
];

const premiumFeatures = [
  { label: 'Studio Quality', value: '24-bit Hi-Res', emphasis: true },
  { label: 'Experience', value: 'Zero Ads', emphasis: true },
  { label: 'Offline', value: 'Unlimited', emphasis: true },
  { label: 'Devices', value: 'Up to 6', emphasis: true },
];

export default function Pricing() {
  return (
    <section
      id="pricing"
      className="py-16 md:py-24 px-5 md:px-10 border-t border-outline-variant"
    >
      <div className="max-w-[1200px] mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-80px' }}
          transition={{ duration: 0.7 }}
          className="text-center mb-12 md:mb-16"
        >
          <span className="block uppercase tracking-[0.25em] text-[11px] font-semibold text-white/80 mb-3">
            Pricing
          </span>
          <h2
            className="text-3xl md:text-5xl font-extrabold text-white tracking-tight mb-4"
            style={{ letterSpacing: '-0.02em' }}
          >
            Choose your fidelity.
          </h2>
          <p className="text-on-surface-variant text-sm md:text-base max-w-xl mx-auto">
            Start free, upgrade when you are ready. Cancel anytime — your library stays
            yours.
          </p>
        </motion.div>

        <div className="max-w-[920px] mx-auto grid grid-cols-1 md:grid-cols-2 gap-5 md:gap-6">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-60px' }}
            transition={{ duration: 0.7 }}
            className="border border-outline-variant p-7 md:p-9 flex flex-col bg-black/40 hover:border-white/30 transition-colors"
          >
            <span className="uppercase text-[11px] font-bold tracking-[0.25em] mb-4 text-white">
              Free
            </span>
            <div className="flex items-baseline gap-1 mb-2">
              <span className="text-4xl md:text-5xl font-extrabold text-white tracking-tight">
                $0
              </span>
              <span className="text-on-surface-variant text-sm font-semibold">/month</span>
            </div>
            <p className="text-on-surface-variant text-sm mb-7">
              Everything you need to get started with the halal library.
            </p>
            <ul className="w-full space-y-3 mb-8 flex-1">
              {freeFeatures.map((f) => (
                <li
                  key={f.label}
                  className="flex justify-between border-b border-outline-variant pb-3 text-sm"
                >
                  <span className="text-on-surface-variant">{f.label}</span>
                  <span className="text-white font-medium">{f.value}</span>
                </li>
              ))}
            </ul>
            <a
              href="#cta"
              className="w-full border border-white text-white py-3.5 text-xs font-bold uppercase tracking-widest hover:bg-white hover:text-black transition-colors text-center"
            >
              Get Started Free
            </a>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-60px' }}
            transition={{ duration: 0.7, delay: 0.12 }}
            className="bg-white text-black p-7 md:p-9 flex flex-col relative overflow-hidden group"
          >
            <div className="absolute top-0 right-0 bg-black text-white px-4 py-1 text-[10px] font-bold uppercase tracking-widest">
              Recommended
            </div>
            <span className="uppercase text-[11px] font-bold tracking-[0.25em] mb-4 text-black">
              Premium
            </span>
            <div className="flex items-baseline gap-1 mb-2">
              <span className="text-4xl md:text-5xl font-extrabold text-black tracking-tight">
                $9.99
              </span>
              <span className="text-zinc-600 text-sm font-semibold">/month</span>
            </div>
            <p className="text-zinc-700 text-sm mb-7">
              The full lossless experience. Everything unlocked, nothing held back.
            </p>
            <ul className="w-full space-y-3 mb-8 flex-1">
              {premiumFeatures.map((f) => (
                <li
                  key={f.label}
                  className="flex justify-between border-b border-zinc-200 pb-3 text-sm"
                >
                  <span className="text-zinc-700">{f.label}</span>
                  <span className="text-black font-bold">{f.value}</span>
                </li>
              ))}
            </ul>
            <a
              href="#cta"
              className="w-full bg-black text-white py-3.5 text-xs font-bold uppercase tracking-widest hover:bg-zinc-800 transition-colors text-center active:scale-95"
            >
              Go Premium
            </a>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
