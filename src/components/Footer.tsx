import { useRef } from 'react';
import { motion } from 'framer-motion';

const columns = [
  {
    title: 'Product',
    links: [
      { name: 'Features', href: '#features' },
      { name: 'Free forever', href: '#pricing' },
      { name: 'Download', href: '#download' },
      { name: 'Changelog', href: '/changelog.html' },
      { name: 'Roadmap', href: '/roadmap.html' },
      { name: 'Downloads', href: '/downloads.html' },
    ],
  },
  {
    title: 'Company',
    links: [
      { name: 'About', href: '/about.html' },
      { name: 'Blog', href: '/blog.html' },
      { name: 'Careers', href: '/careers.html' },
      { name: 'Press', href: '/press.html' },
      { name: 'Contact', href: 'mailto:meliqo.app@gmail.com' },
    ],
  },
  {
    title: 'Resources',
    links: [
      { name: 'Help', href: '/help.html' },
      { name: 'Community', href: '/community.html' },
      { name: 'API', href: '/api.html' },
      { name: 'Status', href: '/status.html' },
      { name: 'Brand', href: '/brand.html' },
    ],
  },
  {
    title: 'Legal',
    links: [
      { name: 'Privacy', href: '/privacy.html' },
      { name: 'Terms', href: '/terms.html' },
      { name: 'Cookies', href: '/cookie.html' },
      { name: 'DMCA', href: '/dmca.html' },
      { name: 'Licenses', href: '/licenses.html' },
    ],
  },
];

const socials = [
  { icon: 'code', href: 'https://github.com/sayyidrafidalhadi/Meliqo', label: 'GitHub' },
  { icon: 'photo_camera', href: 'https://www.instagram.com/zydhh.hadi', label: 'Instagram' },
  { icon: 'work', href: 'https://www.linkedin.com/in/sayyid-rafid-069a69434', label: 'LinkedIn' },
  { icon: 'mail', href: 'mailto:meliqo.app@gmail.com', label: 'Email' },
];

export default function Footer() {
  const emailRef = useRef<HTMLInputElement>(null);

  return (
    <footer className="relative border-t border-outline-variant bg-black pt-16 md:pt-20 pb-10 px-5 md:px-10 overflow-hidden">
      <div className="relative max-w-[1200px] mx-auto">
        <div className="grid grid-cols-2 md:grid-cols-6 gap-10 md:gap-12 mb-12 md:mb-16">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.35 }}
            className="col-span-2"
          >
            <a href="#hero" className="flex items-center mb-4">
              <img
                src="/icon.png"
                alt="Meliqo"
                className="h-[50px] w-auto"
              />
            </a>
            <p className="text-sm text-on-surface-variant leading-relaxed max-w-xs mb-2">
              Your music, refracted. A free YouTube Music app for Android phones and TVs —
              no ads, no tracking.
            </p>
            <p className="text-[11px] text-on-surface-variant/70 leading-relaxed max-w-xs mb-6">
              Independent and unofficial. Not affiliated with Google, YouTube or YouTube Music.
              v1.0.0-rc out now — official Jan 1, 2027 (Android), Feb 1, 2027 (Mac, Windows &amp; Linux).
            </p>
            <form
              onSubmit={(e) => {
                e.preventDefault();
                const email = emailRef.current?.value;
                if (email) {
                  window.open(
                    `mailto:meliqo.app@gmail.com?subject=Newsletter%20subscription&body=Please%20subscribe%20me:%20${encodeURIComponent(email)}`,
                    '_blank'
                  );
                }
              }}
              className="flex flex-col sm:flex-row gap-2 max-w-sm"
            >
              <input
                ref={emailRef}
                type="email"
                placeholder="you@example.com"
                className="flex-1 bg-transparent border border-outline-variant px-3 py-2.5 text-sm text-white placeholder:text-on-surface-variant focus:border-white focus:outline-none transition-colors"
              />
              <button
                type="submit"
                className="bg-white text-black text-xs font-bold uppercase tracking-widest px-5 py-2.5 whitespace-nowrap hover:opacity-90 transition-opacity"
              >
                Subscribe
              </button>
            </form>
            <p className="text-on-surface-variant text-[10px] uppercase tracking-widest mt-3">
              One email a month. No spam.
            </p>
          </motion.div>

          {columns.map((col, i) => (
            <motion.div
              key={col.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.35, delay: 0.03 + i * 0.03 }}
            >
              <h4 className="text-xs uppercase tracking-widest font-bold text-white mb-4">
                {col.title}
              </h4>
              <ul className="space-y-2.5">
                {col.links.map((l) => (
                  <li key={l.name}>
                    <a
                      href={l.href}
                      className="text-sm text-on-surface-variant hover:text-white transition-colors"
                    >
                      {l.name}
                    </a>
                  </li>
                ))}
              </ul>
            </motion.div>
          ))}
        </div>

        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.35, delay: 0.15 }}
          className="pt-8 border-t border-outline-variant flex flex-col md:flex-row justify-between items-center gap-4"
        >
          <p className="text-xs text-on-surface-variant uppercase tracking-widest">
            &copy; 2026 Sayyid Rafid Al Hadi · GPL-3.0-or-later
          </p>
          <div className="flex gap-2">
            {socials.map((s) => (
              <a
                key={s.label}
                href={s.href}
                aria-label={s.label}
                className="w-9 h-9 border border-outline-variant flex items-center justify-center text-on-surface-variant hover:text-white hover:border-white transition-all"
              >
                <span className="material-symbols-outlined text-lg">{s.icon}</span>
              </a>
            ))}
          </div>
        </motion.div>
      </div>
    </footer>
  );
}
