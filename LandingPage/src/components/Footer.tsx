import { motion } from 'framer-motion';

const columns = [
  {
    title: 'Product',
    links: [
      { name: 'Features', href: '#features' },
      { name: 'Pricing', href: '#pricing' },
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
      { name: 'Press kit', href: '/press.html' },
      { name: 'Contact', href: 'mailto:hello@meliqo.app' },
    ],
  },
  {
    title: 'Resources',
    links: [
      { name: 'Help center', href: '/help.html' },
      { name: 'Community', href: '/community.html' },
      { name: 'API docs', href: '/api.html' },
      { name: 'Status', href: '/status.html' },
      { name: 'Brand', href: '/brand.html' },
    ],
  },
  {
    title: 'Legal',
    links: [
      { name: 'Privacy Policy', href: '/privacy.html' },
      { name: 'Terms of Service', href: '/terms.html' },
      { name: 'Cookie Policy', href: '/cookie.html' },
      { name: 'DMCA', href: '/dmca.html' },
      { name: 'Licenses', href: '/licenses.html' },
    ],
  },
];

const socials = [
  { icon: 'mail', href: 'mailto:hello@meliqo.app', label: 'Email' },
  { icon: 'link', href: 'https://linktr.ee/meliqo', label: 'Linktree' },
  { icon: 'code', href: 'https://github.com/meliqo', label: 'GitHub' },
  { icon: 'alternate_email', href: 'https://x.com/meliqo', label: 'X' },
];

export default function Footer() {
  return (
    <footer className="relative border-t border-outline-variant bg-black pt-16 md:pt-20 pb-10 px-5 md:px-10 overflow-hidden">
      <div
        aria-hidden
        className="absolute inset-0 opacity-10 pointer-events-none bg-center bg-cover"
        style={{ backgroundImage: "url('/wave-pattern.png')" }}
      />
      <div className="relative max-w-[1200px] mx-auto">
        <div className="grid grid-cols-2 md:grid-cols-6 gap-10 md:gap-12 mb-12 md:mb-16">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="col-span-2"
          >
            <a href="#hero" className="flex items-center gap-2.5 mb-4">
              <span className="material-symbols-outlined text-white text-2xl">graphic_eq</span>
              <span className="text-xl font-extrabold tracking-tight text-white">Meliqo</span>
            </a>
            <p className="text-on-surface-variant text-sm leading-relaxed max-w-xs mb-6">
              Pure sound, pure halal. The audio platform for Muslims who refuse to choose
              between quality and values.
            </p>
            <form
              onSubmit={(e) => e.preventDefault()}
              className="flex flex-col sm:flex-row gap-2 max-w-sm"
            >
              <input
                type="email"
                placeholder="you@example.com"
                className="flex-1 bg-transparent border border-outline-variant px-3 py-2.5 text-sm text-white placeholder:text-on-surface-variant focus:border-white focus:outline-none transition-colors"
              />
              <button
                type="submit"
                className="bg-white text-black text-xs font-bold uppercase tracking-widest px-5 py-2.5 hover-invert whitespace-nowrap"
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
              transition={{ duration: 0.6, delay: 0.05 + i * 0.05 }}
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
          transition={{ duration: 0.6, delay: 0.3 }}
          className="pt-8 border-t border-outline-variant flex flex-col md:flex-row justify-between items-center gap-4"
        >
          <p className="text-xs text-on-surface-variant uppercase tracking-widest">
            © 2026 Meliqo. Crafted for the soul.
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
