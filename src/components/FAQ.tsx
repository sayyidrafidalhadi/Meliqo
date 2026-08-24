import { useState, useEffect } from 'react';
import { AnimatePresence, motion } from 'framer-motion';

const faqs = [
  {
    q: 'Is Meliqo really free?',
    a: 'Yes. The Free tier is free forever — full library access, standard quality, personalised recommendations. Premium unlocks our highest audio quality (up to 256 kbps Opus), offline downloads, and zero ads. Your money funds curation, the artists we license, and audio engineering.',
  },
  {
    q: 'What makes Meliqo different from other streaming services?',
    a: 'Every release passes through a two-step process: a curator panel reviews sourcing, mastering, and metadata, and our audio-engineering pipeline verifies source integrity and true bitrate. Anything that does not pass is excluded or relabelled — we would rather have a smaller library than a compromised one. Licensed lossless sources are on the roadmap.',
  },
  {
    q: 'Will there be an iOS app?',
    a: 'Yes, the iOS and Android apps are coming soon. Native Windows and Linux desktop apps are also in development. All platforms are being built for launch.',
  },
  {
    q: 'How is my data handled?',
    a: 'We do not sell your data, ever. Listening history is stored locally when possible and synced end-to-end encrypted. We collect the minimum needed to keep the service running and never share it with advertisers.',
  },
  {
    q: 'Can I download for offline listening?',
    a: 'Yes — every track, album, and playlist is downloadable in the highest available quality. Downloads are tied to your account and accessible across all your devices.',
  },
  {
    q: 'Do you support multiple languages?',
    a: 'Meliqo ships in 12 interface languages and serves content in 35+ spoken languages. Lyrics and liner notes are available in 40+ languages, and we are adding more every release cycle.',
  },
];

function FAQItem({ q, a, isOpen, onToggle }: { q: string; a: string; isOpen: boolean; onToggle: () => void }) {
  return (
    <div className="border-b border-outline-variant">
      <button
        onClick={onToggle}
        className="w-full py-5 flex items-start justify-between gap-4 text-left group"
        aria-expanded={isOpen}
      >
        <span className="text-sm md:text-base font-semibold text-white pr-4 group-hover:text-on-surface-variant transition-colors">
          {q}
        </span>
        <motion.span
          animate={{ rotate: isOpen ? 45 : 0 }}
          transition={{ duration: 0.15, ease: [0.16, 1, 0.3, 1] }}
          className="material-symbols-outlined text-white text-lg flex-shrink-0 mt-0.5"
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
            transition={{ duration: 0.2, ease: [0.16, 1, 0.3, 1] }}
            className="overflow-hidden"
          >
            <p className="text-sm text-on-surface-variant leading-relaxed pb-5 pr-12 max-w-2xl">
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

  useEffect(() => {
    const faqSchema = {
      '@context': 'https://schema.org',
      '@type': 'FAQPage',
      'mainEntity': faqs.map(f => ({
        '@type': 'Question',
        'name': f.q,
        'acceptedAnswer': { '@type': 'Answer', 'text': f.a },
      })),
    };
    const script = document.createElement('script');
    script.type = 'application/ld+json';
    script.id = 'faq-schema';
    script.textContent = JSON.stringify(faqSchema);
    document.head.appendChild(script);
    return () => { const s = document.getElementById('faq-schema'); s?.remove(); };
  }, []);

  return (
    <section id="faq" className="py-16 md:py-24 px-5 md:px-10 border-t border-outline-variant">
      <div className="max-w-[1200px] mx-auto">
        <div className="grid lg:grid-cols-12 gap-10 lg:gap-16">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-80px' }}
            transition={{ duration: 0.4 }}
            className="lg:col-span-4"
          >
            <p className="section-label mb-4">Questions</p>
            <h2 className="heading-lg leading-[1.05] mb-5">
              Everything you wanted to ask.
            </h2>
            <p className="body-sm mb-6">
              Could not find what you are looking for? Our team replies to every email within a working day.
            </p>
            <a
              href="mailto:meliqo.app@gmail.com"
              className="inline-flex items-center gap-2 text-sm font-semibold text-white border-b border-white pb-1 hover:opacity-70 transition-opacity"
            >
              meliqo.app@gmail.com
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
