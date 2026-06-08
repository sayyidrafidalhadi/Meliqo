import { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { cn } from '@/lib/utils';

const links = [
  { name: 'Explore', href: '#hero' },
  { name: 'Features', href: '#features' },
  { name: 'Halal Music', href: '#halal' },
  { name: 'Premium', href: '#pricing' },
  { name: 'FAQ', href: '#faq' },
];

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const [active, setActive] = useState('#hero');

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 30);
      const ids = links.map((l) => l.href);
      const y = window.scrollY + window.innerHeight * 0.35;
      for (const id of ids) {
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
    return () => {
      document.body.style.overflow = '';
    };
  }, [open]);

  return (
    <>
      <nav
        className={cn(
          'sticky top-0 z-50 w-full border-b transition-all duration-300',
          scrolled
            ? 'nav-blur border-outline-variant py-3'
            : 'nav-blur border-transparent py-5'
        )}
      >
        <div className="max-w-[1200px] mx-auto px-5 md:px-10 flex items-center justify-between">
          <a
            href="#hero"
            className="flex items-center gap-2.5 group"
            onClick={() => setOpen(false)}
          >
            <span className="material-symbols-outlined text-white text-2xl group-hover:rotate-12 transition-transform">
              graphic_eq
            </span>
            <span className="text-lg md:text-xl font-extrabold tracking-tight text-white">
              Meliqo
            </span>
          </a>

          <div className="hidden md:flex items-center gap-8">
            {links.map((l) => (
              <a
                key={l.name}
                href={l.href}
                className={cn(
                  'relative text-sm font-medium tracking-wide transition-colors',
                  active === l.href ? 'text-white' : 'text-on-surface-variant hover:text-white'
                )}
              >
                {l.name}
                {active === l.href && (
                  <motion.span
                    layoutId="nav-underline"
                    className="absolute -bottom-1.5 left-0 right-0 h-0.5 bg-white"
                    transition={{ type: 'spring', stiffness: 400, damping: 30 }}
                  />
                )}
              </a>
            ))}
          </div>

          <div className="hidden md:flex items-center gap-3">
            <a
              href="https://app.meliqo.app/login"
              className="text-sm font-medium text-on-surface-variant hover:text-white transition-colors px-3 py-2"
            >
              Log In
            </a>
            <a
              href="#cta"
              className="bg-white text-black text-sm font-bold px-5 py-2.5 active:scale-95 transition-transform hover-invert"
            >
              Get Started
            </a>
          </div>

          <button
            aria-label="Toggle menu"
            className="md:hidden text-white p-2 -mr-2"
            onClick={() => setOpen(true)}
          >
            <span className="material-symbols-outlined">menu</span>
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
            <div className="flex items-center justify-between px-5 py-5 border-b border-outline-variant">
              <a
                href="#hero"
                onClick={() => setOpen(false)}
                className="flex items-center gap-2.5"
              >
                <span className="material-symbols-outlined text-white text-2xl">graphic_eq</span>
                <span className="text-xl font-extrabold tracking-tight text-white">Meliqo</span>
              </a>
              <button
                aria-label="Close menu"
                className="text-white p-2 -mr-2 hover:bg-white/10 rounded-full transition-colors"
                onClick={() => setOpen(false)}
              >
                <span className="material-symbols-outlined">close</span>
              </button>
            </div>

            <div className="flex-1 flex flex-col items-center justify-center gap-6 px-6">
              {links.map((l, i) => (
                <motion.a
                  key={l.name}
                  href={l.href}
                  onClick={() => setOpen(false)}
                  initial={{ opacity: 0, y: 16 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.05 + i * 0.05, duration: 0.4 }}
                  className="text-3xl font-extrabold text-white tracking-tight hover:text-on-surface-variant transition-colors"
                >
                  {l.name}
                </motion.a>
              ))}
            </div>

            <div className="px-5 pb-10 pt-6 border-t border-outline-variant flex flex-col gap-3">
              <a
                href="#cta"
                onClick={() => setOpen(false)}
                className="w-full bg-white text-black py-4 font-bold text-base text-center hover-invert"
              >
                Get Started Free
              </a>
              <a
                href="https://app.meliqo.app/login"
                onClick={() => setOpen(false)}
                className="w-full border border-white/30 text-white py-4 font-bold text-base text-center"
              >
                Log In
              </a>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
