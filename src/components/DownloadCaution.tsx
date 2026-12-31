import { createContext, useCallback, useContext, useEffect, useState, type MouseEvent, type ReactNode } from 'react';
import { AnimatePresence, motion } from 'framer-motion';

export const APK_URL =
  'https://github.com/sayyidrafidalhadi/Meliqo/releases/download/v1.0.0/meliqo-1.0.0-universal.apk';

const DownloadCautionContext = createContext<() => void>(() => {});

/**
 * Handler for a download button: stops the direct download and opens the
 * caution popup instead. Modified clicks (new tab/window) still go straight
 * to the APK, as the listener asked for a new tab.
 */
export function useDownloadCautionClick() {
  const ask = useContext(DownloadCautionContext);
  return (e: MouseEvent<HTMLAnchorElement>) => {
    if (e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
    e.preventDefault();
    ask();
  };
}

const steps = [
  <>
    Make a backup in the app: <strong className="text-white">Settings → Backup &amp; about → Back up</strong>. Keep the
    backup file safe.
  </>,
  <>
    <strong className="text-white">Uninstall</strong> the current app.
  </>,
  <>
    <strong className="text-white">Download and install</strong> the latest release (v1.0.0) — tap Download now below.
  </>,
  <>
    Open the new app and restore it: <strong className="text-white">Settings → Backup &amp; about → Restore from a
    backup</strong>, then pick the backup from step 1.
  </>,
];

/**
 * The caution shown before a download: anyone updating from a recent rc/beta
 * build must back up, uninstall, install this release, then restore — Android
 * will not install it over the older build because it is signed with a new key.
 */
export default function DownloadCautionProvider({ children }: { children: ReactNode }) {
  const [open, setOpen] = useState(false);
  const ask = useCallback(() => setOpen(true), []);
  const close = useCallback(() => setOpen(false), []);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') close();
    };
    window.addEventListener('keydown', onKey);
    const prev = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    return () => {
      window.removeEventListener('keydown', onKey);
      document.body.style.overflow = prev;
    };
  }, [open, close]);

  return (
    <DownloadCautionContext.Provider value={ask}>
      {children}
      <AnimatePresence>
        {open && (
          <div className="fixed inset-0 z-[200] flex items-end justify-center p-4 sm:items-center" role="presentation">
            <motion.button
              type="button"
              aria-label="Close"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={close}
              className="absolute inset-0 cursor-default bg-black/70 backdrop-blur-sm"
            />
            <motion.div
              role="dialog"
              aria-modal="true"
              aria-labelledby="download-caution-title"
              initial={{ opacity: 0, y: 24, scale: 0.97 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: 16, scale: 0.98 }}
              transition={{ duration: 0.25, ease: [0.16, 1, 0.3, 1] }}
              className="liquid-glass relative max-h-[90vh] w-full max-w-lg overflow-y-auto rounded-[28px] p-6 shadow-2xl md:p-8"
            >
              <button
                type="button"
                aria-label="Close"
                onClick={close}
                className="liquid-glass absolute right-4 top-4 flex h-9 w-9 items-center justify-center rounded-full text-white"
              >
                <span className="material-symbols-outlined text-lg">close</span>
              </button>

              <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-full bg-white/10 text-white">
                <span className="material-symbols-outlined text-2xl">warning</span>
              </div>
              <h2 id="download-caution-title" className="mb-2 pr-10 text-2xl font-bold tracking-tight text-white">
                Before you download
              </h2>
              <p className="text-sm leading-relaxed text-zinc-300">
                Updating from a recent rc/beta build? Android will not install this release over it, because it is
                signed with a new key. Follow these steps:
              </p>

              <ol className="mt-5 space-y-4">
                {steps.map((step, i) => (
                  <li key={i} className="flex gap-3">
                    <span className="mt-0.5 flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-white text-xs font-bold text-black">
                      {i + 1}
                    </span>
                    <p className="text-sm leading-relaxed text-zinc-300">{step}</p>
                  </li>
                ))}
              </ol>

              <p className="mt-5 text-xs leading-relaxed text-zinc-400">
                New here, or already on v1.0.0 from this page? Skip the steps and tap Download now.
              </p>

              <div className="mt-6 flex flex-wrap gap-3">
                <a
                  href={APK_URL}
                  onClick={close}
                  className="btn-liquid-glass inline-flex items-center gap-2 rounded-full px-7 py-3.5 text-xs font-semibold uppercase tracking-widest"
                >
                  Download now
                  <span className="material-symbols-outlined text-base">download</span>
                </a>
                <button
                  type="button"
                  onClick={close}
                  className="liquid-glass inline-flex items-center rounded-full px-6 py-3.5 text-xs font-semibold uppercase tracking-widest text-white"
                >
                  Cancel
                </button>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </DownloadCautionContext.Provider>
  );
}
