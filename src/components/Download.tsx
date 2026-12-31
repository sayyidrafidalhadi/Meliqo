import { motion } from 'framer-motion';
import { APK_URL, useDownloadCautionClick } from './DownloadCaution';

const platforms = [
  { icon: 'smartphone', name: 'Android phone', sub: 'APK · Android 8.0+', status: 'Out now · v1.0.0', cta: 'Download APK', href: APK_URL },
  { icon: 'tv', name: 'Android TV', sub: 'Google TV · Downloader code 8986606', status: 'Out now · v1.0.0', cta: 'Get it on TV', href: '/downloads.html' },
  { icon: 'laptop_mac', name: 'Mac', sub: 'macOS', status: 'Official Feb 1, 2027', cta: 'Coming Feb 1, 2027', href: '/downloads.html' },
  { icon: 'desktop_windows', name: 'Windows', sub: 'Windows', status: 'Official Feb 1, 2027', cta: 'Coming Feb 1, 2027', href: '/downloads.html' },
  { icon: 'terminal', name: 'Linux', sub: 'Linux', status: 'Official Feb 1, 2027', cta: 'Coming Feb 1, 2027', href: '/downloads.html' },
  { icon: 'code', name: 'GitHub', sub: 'Releases · Source · GPL-3.0', status: 'Open source', cta: 'Open releases', href: 'https://github.com/sayyidrafidalhadi/Meliqo/releases' },
];

export default function Download() {
  const onDownloadClick = useDownloadCautionClick();
  return (
    <section id="download" className="py-16 md:py-24 px-5 md:px-10">
      <div className="max-w-[1200px] mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-80px' }}
          transition={{ duration: 0.4 }}
          className="mb-12 md:mb-16"
        >
          <p className="section-label mb-4">Get Meliqo — v1.0.0 out now</p>
          <div className="md:flex md:items-end md:justify-between gap-10">
            <h2 className="heading-lg max-w-[460px] mb-4 md:mb-0">
              Android today.{' '}
              <span className="text-on-surface-variant font-light italic">Everywhere soon.</span>
            </h2>
            <p className="body-lg max-w-sm">
              Download the APK, allow installs from your browser or file manager —
              that is it. Out now on Android; Feb 1, 2027 on Mac,
              Windows &amp; Linux.
            </p>
          </div>
        </motion.div>

        <div className="grid grid-cols-2 md:grid-cols-3 gap-4 md:gap-5">
          {platforms.map((p, i) => (
            <motion.a
              key={p.name}
              href={p.href}
              onClick={p.href === APK_URL ? onDownloadClick : undefined}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-30px' }}
              transition={{ duration: 0.3, delay: i * 0.03 }}
              className="liquid-glass rounded-3xl p-6 md:p-8 flex flex-col items-center text-center hover:border-white/30 transition-all"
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
              <span className={`text-[10px] font-semibold uppercase tracking-widest text-white mt-auto ${p.href === APK_URL ? 'btn-liquid-glass rounded-full px-4 py-2' : ''}`}>
                {p.cta} →
              </span>
            </motion.a>
          ))}
        </div>
      </div>
    </section>
  );
}
