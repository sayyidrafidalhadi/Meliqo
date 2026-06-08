import { motion } from 'framer-motion';
import BorderGlow from './BorderGlow';

const freeFeatures = [
  { label: 'Quality', value: '160 kbps standard' },
  { label: 'Ads', value: 'Minimal' },
  { label: 'Library access', value: 'Full' },
  { label: 'Devices', value: 'Up to 3' },
];

const premiumFeatures = [
  { label: 'Quality', value: '24-bit / 192 kHz' },
  { label: 'Ads', value: 'Zero' },
  { label: 'Offline downloads', value: 'Unlimited' },
  { label: 'Devices', value: 'Unlimited' },
];

export default function Pricing() {
  return (
    <section id="pricing" className="relative py-16 md:py-24 px-5 md:px-10 overflow-hidden">
      <div
        aria-hidden
        className="absolute inset-0 opacity-[0.04] pointer-events-none bg-center bg-cover"
        style={{ backgroundImage: "url('/wave-pattern.png')" }}
      />
      <div className="max-w-[1200px] mx-auto relative">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-80px' }}
          transition={{ duration: 0.4 }}
          className="mb-12 md:mb-16"
        >
          <p className="section-label mb-4">Pricing</p>
          <h2 className="heading-lg max-w-[420px]">
            Choose your fidelity.
          </h2>
        </motion.div>

        <div className="max-w-[920px] mx-auto grid grid-cols-1 md:grid-cols-2 gap-5">
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: '-60px' }}
                        transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }
}
            className="border border-outline-variant p-8 md:p-10 flex flex-col bg-black/30 hover:border-white/20 transition-colors"
          >
            <p className="overline text-on-surface-variant mb-1">Free</p>
            <div className="flex items-baseline gap-1 mb-2">
              <span className="text-5xl md:text-6xl font-black text-white tracking-tighter">₹0</span>
              <span className="text-sm font-medium text-on-surface-variant">/month</span>
            </div>
            <p className="body-sm mb-8 mt-3">
              Everything you need to start your halal audio journey.
            </p>
            <ul className="w-full space-y-3 mb-8 flex-1">
              {freeFeatures.map((f) => (
                <li key={f.label} className="flex justify-between border-b border-outline-variant pb-3 text-sm">
                  <span className="text-on-surface-variant font-medium">{f.label}</span>
                  <span className="text-white font-semibold">{f.value}</span>
                </li>
              ))}
            </ul>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: '-60px' }}
            transition={{ duration: 0.4, delay: 0.06, ease: [0.16, 1, 0.3, 1] }}
            className="h-full"
          >
            <BorderGlow
              backgroundColor="#ffffff"
              glowColor="0 0 0"
              glowIntensity={0.6}
              borderRadius={0}
              glowRadius={20}
              edgeSensitivity={25}
              coneSpread={20}
              colors={['#059669', '#10b981', '#34d399']}
              fillOpacity={0.15}
              className="bg-white text-black h-full"
            >
              <div className="p-8 md:p-10 flex flex-col flex-1">
                <span className="absolute top-0 right-0 bg-black text-white px-4 py-1 text-[10px] font-bold uppercase tracking-widest">
                  Recommended
                </span>
                <p className="overline text-zinc-500 mb-1">Premium</p>
                <div className="flex items-baseline gap-1 mb-2">
                  <span className="text-5xl md:text-6xl font-black text-black tracking-tighter">₹49</span>
                  <span className="text-sm font-medium text-zinc-500">/month</span>
                </div>
                <p className="text-sm text-zinc-600 mb-8 mt-3">
                  The full lossless experience. Unlocked, unlimited, uncompromised.
                </p>
                <ul className="w-full space-y-3 mb-8 flex-1">
                  {premiumFeatures.map((f) => (
                    <li key={f.label} className="flex justify-between border-b border-zinc-200 pb-3 text-sm">
                      <span className="text-zinc-600 font-medium">{f.label}</span>
                      <span className="text-black font-bold">{f.value}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </BorderGlow>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
