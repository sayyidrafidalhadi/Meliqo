import { useState, useEffect } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { APK_URL, useDownloadCautionClick } from './DownloadCaution';

const links = [
  { name: 'Features', href: '#features' },
  { name: 'Sound', href: '#standard' },
  { name: 'Free forever', href: '#pricing' },
  { name: 'FAQ', href: '#faq' },
];

export default function Navbar() {
  const onDownloadClick = useDownloadCautionClick();
  const [open, setOpen] = useState(false);
  const [active, setActive] = useState('#hero');

  useEffect(() => {
    const anchorIds = links.map((l) => l.href).filter((h) => h.startsWith('#'));
    const onScroll = () => {
      const y = window.scrollY + window.innerHeight * 0.35;
      for (const id of anchorIds) {
        const el = document.querySelector(id) as HTMLElement | null;
        if (el && el.offsetTop <= y && el.offsetTop + el.offsetHeight > y) {
          setActive(id);
        }
      }
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    document.body.style.overflow = open ? 'hidden' : '';
    return () => { document.body.style.overflow = ''; };
  }, [open]);

  return (
    <>
      <nav className="fixed top-0 left-0 right-0 z-50 nav-blur border-b border-outline-variant">
        <div className="max-w-[1200px] mx-auto px-5 md:px-10 flex items-center justify-between h-16">
          <a href="#hero" onClick={() => setOpen(false)} className="flex items-center gap-2">
            <img
              src="/icon-transparent.png"
              alt=""
              className="h-6 w-auto"
            />
            <span className="text-base font-bold tracking-tight text-white">Meliqo</span>
          </a>

          <div className="hidden md:flex items-center gap-1">
            {links.map((l) => (
              <a
                key={l.name}
                href={l.href}
                className={`px-4 py-2 text-xs font-medium uppercase tracking-widest transition-colors ${
                  active === l.href
                    ? 'text-white'
                    : 'text-on-surface-variant hover:text-white'
                }`}
              >
                {l.name}
              </a>
            ))}
            <a
              href={APK_URL}
              onClick={onDownloadClick}
              className="btn-liquid-glass ml-2 rounded-full font-semibold px-4 py-2 text-xs uppercase tracking-widest"
            >
              Download APK
            </a>
          </div>

          <button
            aria-label="Toggle menu"
            className="md:hidden text-white p-2 -mr-2"
            onClick={() => setOpen(true)}
          >
            <span className="material-symbols-outlined text-xl">menu</span>
          </button>
        </div>
      </nav>

      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            className="fixed inset-0 z-[100] bg-black flex flex-col"
          >
            <div className="flex items-center justify-between px-5 h-16 border-b border-outline-variant">
              <a href="#hero" onClick={() => setOpen(false)} className="flex items-center gap-2">
                <img
                  src="/icon-transparent.png"
                  alt=""
                  className="h-6 w-auto"
                />
                <span className="text-base font-bold tracking-tight text-white">Meliqo</span>
              </a>
              <button
                aria-label="Close menu"
                className="text-white p-2"
                onClick={() => setOpen(false)}
              >
                <span className="material-symbols-outlined text-xl">close</span>
              </button>
            </div>

            <div className="flex-1 flex flex-col items-center justify-center gap-8 px-6">
              {links.map((l, i) => (
                <motion.a
                  key={l.name}
                  href={l.href}
                  onClick={() => setOpen(false)}
                  initial={{ opacity: 0, y: 16 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.05 + i * 0.06, duration: 0.4 }}
                  className="heading-lg text-white hover:text-on-surface-variant transition-colors"
                >
                  {l.name}
                </motion.a>
              ))}
              <motion.a
                href={APK_URL}
                onClick={(e) => { onDownloadClick(e); setOpen(false); }}
                initial={{ opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.3, duration: 0.4 }}
                className="btn-liquid-glass rounded-full font-semibold px-7 py-3.5 text-xs uppercase tracking-widest"
              >
                Download APK — v1.0.0
              </motion.a>
            </div>

          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
