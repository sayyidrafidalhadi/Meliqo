import { useState, useEffect } from 'react';
import { AnimatePresence, motion } from 'framer-motion';

const faqs = [
  {
    q: 'Is Meliqo really free?',
    a: 'Yes — ₹0, forever. There is no premium tier, no paywall and no ads. Playback, word-by-word lyrics, downloads, widgets, TV support and personalization are all included from day one. Meliqo is built in spare time; optional UPI tips (9526755210-1@nyes) help, and none is expected. Today\u2019s release is the v1.0.0-rc; the official release is Jan 1, 2027 on Android and Feb 1, 2027 on Mac, Windows & Linux — still free.',
  },
  {
    q: 'Do I need an account?',
    a: 'No. Make playlists and save albums without signing in. If you sign in with YouTube Music, your library syncs — and your session is stored only inside the app. You can also bring your plays and playlists from Spotify, YouTube Music or Last.fm; they stay on your phone.',
  },
  {
    q: 'Which devices does Meliqo run on?',
    a: 'The RC runs today on Android 8.0 or newer phones and tablets, plus Android TV and Google TV — type code 8986606 into the Downloader app on the TV, or share Meliqo from your phone (Settings → Speakers, TVs & browser). It also casts to Chromecast and works with Android Auto. Official release: Jan 1, 2027 for Android, and Feb 1, 2027 for Mac, Windows and Linux.',
  },
  {
    q: 'Is Meliqo affiliated with Google or YouTube?',
    a: 'No. Meliqo is an independent, unofficial app. It is not affiliated with, endorsed by, or connected to Google, YouTube or YouTube Music.',
  },
  {
    q: 'How is my data handled?',
    a: 'There is no Meliqo server and no tracking. Your history, recommendations, downloads and settings stay on your phone. Meliqo connects directly from your phone to YouTube Music and lyric services; optional extras you turn on (Last.fm, Spotify, Discord) talk to those services only when enabled.',
  },
  {
    q: 'Android said “App was denied access” for the lock screen player. What do I do?',
    a: 'The optional lock screen player needs “Display over other apps”. On Android 13+, open Meliqo\u2019s App info page, tap ⋮ at the top right, tap Allow restricted settings, then go back and allow the permission. Meliqo uses it only to bring its player up on your lock screen.',
  },
  {
    q: 'Meliqo is not in Android Auto\u2019s list. Why?',
    a: 'Android Auto hides apps that don\u2019t come from the Play Store. Open Android Auto\u2019s settings, tap the version number about 10 times, then in ⋮ → Developer settings turn on Unknown sources. (Car lyrics are for passengers and parked use only.)',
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
              Could not find what you are looking for? Bug reports and ideas are welcome on GitHub.
            </p>
            <a
              href="https://github.com/sayyidrafidalhadi/Meliqo/issues"
              className="inline-flex items-center gap-2 text-sm font-semibold text-white border-b border-white pb-1 hover:opacity-70 transition-opacity"
            >
              github.com/sayyidrafidalhadi/Meliqo/issues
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
