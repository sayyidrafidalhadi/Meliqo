import { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';

const faqs = [
  {
    q: 'Is Meliqo really free?',
    a: 'Yes. The Free tier is free forever — full halal library access, standard quality, and personalised recommendations. Premium unlocks lossless 24-bit audio, offline downloads, and an ad-free experience. Your money funds curation, scholars, and the reciters we license.',
  },
  {
    q: 'What makes a track "halal" on Meliqo?',
    a: 'Every release passes through a two-step process: a curator panel reviews lyrics, intent, and context, and our audio-engineering pipeline checks for synthesised or hidden instrumentation. Anything that does not pass is excluded or relabelled — we would rather have a smaller library than a compromised one.',
  },
  {
    q: 'Will there be an iOS app?',
    a: 'Yes. The web app and Android beta are live, and the iOS app is in active development. Join the waitlist to be notified the moment it ships.',
  },
  {
    q: 'How is my data handled?',
    a: 'We do not sell your data, ever. Listening history is stored locally when possible and synced end-to-end encrypted. We collect the minimum needed to keep the service running and never share it with advertisers.',
  },
  {
    q: 'Can I download for offline listening?',
    a: 'On the Premium tier, yes — every track, album, and playlist is downloadable in the highest available quality. Downloads are tied to your account and accessible across all your devices.',
  },
  {
    q: 'Do you support multiple languages?',
    a: 'Meliqo ships in 12 interface languages and serves content in 35+ spoken languages. Quran translations are available in 40+ languages, and we are adding more every release cycle.',
  },
];

function FAQItem({ q, a, isOpen, onToggle }: { q: string; a: string; isOpen: boolean; onToggle: () => void }) {
  return (
    <div className="border-b border-outline-variant">
      <button
        onClick={onToggle}
        className="w-full py-5 md:py-6 flex items-start justify-between gap-4 text-left group"
        aria-expanded={isOpen}
      >
        <span className="text-base md:text-lg font-semibold text-white pr-4 group-hover:text-on-surface-variant transition-colors">
          {q}
        </span>
        <motion.span
          animate={{ rotate: isOpen ? 45 : 0 }}
          transition={{ duration: 0.3, ease: [0.16, 1, 0.3, 1] }}
          className="material-symbols-outlined text-white text-xl flex-shrink-0 mt-1"
        >
          add
        </motion.span>
      </button>
      <AnimatePresence initial={false}>
        {isOpen && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: 'auto', opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
            className="overflow-hidden"
          >
            <p className="text-on-surface-variant text-sm md:text-base leading-relaxed pb-5 md:pb-6 pr-12 max-w-3xl">
              {a}
            </p>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

export default function FAQ() {
  const [open, setOpen] = useState<number | null>(0);

  return (
    <section id="faq" className="py-16 md:py-24 px-5 md:px-10 border-t border-outline-variant">
      <div className="max-w-[1200px] mx-auto">
        <div className="grid lg:grid-cols-12 gap-10 lg:gap-16">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-80px' }}
            transition={{ duration: 0.7 }}
            className="lg:col-span-4"
          >
            <span className="block uppercase tracking-[0.25em] text-[11px] font-semibold text-white/80 mb-3">
              Questions
            </span>
            <h2
              className="text-3xl md:text-5xl font-extrabold text-white tracking-tight leading-[1.05] mb-5"
              style={{ letterSpacing: '-0.02em' }}
            >
              Everything you wanted to ask.
            </h2>
            <p className="text-on-surface-variant text-sm md:text-base leading-relaxed mb-6">
              Could not find what you are looking for? Our team replies to every email
              within a working day.
            </p>
            <a
              href="mailto:hello@meliqo.app"
              className="inline-flex items-center gap-2 text-sm font-semibold text-white border-b border-white pb-1 hover:opacity-70 transition-opacity"
            >
              hello@meliqo.app
              <span className="material-symbols-outlined text-base">arrow_forward</span>
            </a>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-80px' }}
            transition={{ duration: 0.7, delay: 0.1 }}
            className="lg:col-span-8 lg:pt-2"
          >
            <div className="border-t border-outline-variant">
              {faqs.map((f, i) => (
                <FAQItem
                  key={f.q}
                  q={f.q}
                  a={f.a}
                  isOpen={open === i}
                  onToggle={() => setOpen(open === i ? null : i)}
                />
              ))}
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
