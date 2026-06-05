import { useState, useRef, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Search, Command, LogOut, ChevronDown } from 'lucide-react';
import { useAuthStore, useUIStore } from '@/store';

export function Navbar() {
  const { user } = useAuthStore();
  const { setCommandPaletteOpen } = useUIStore();
  const [menuOpen, setMenuOpen] = useState(false);
  const menuRef = useRef<HTMLDivElement>(null);
  const { signOut } = useAuthStore();

  useEffect(() => {
    const handler = (e: MouseEvent) => {
      if (menuRef.current && !menuRef.current.contains(e.target as Node)) {
        setMenuOpen(false);
      }
    };
    document.addEventListener('mousedown', handler);
    return () => document.removeEventListener('mousedown', handler);
  }, []);

  return (
    <header className="sticky top-0 z-40 h-16 border-b border-border-light bg-amoled/70 backdrop-blur-xl">
      <div className="flex items-center justify-between h-full px-6 gap-4">
        {/* Search / Command palette trigger */}
        <button
          onClick={() => setCommandPaletteOpen(true)}
          className="flex items-center gap-2.5 px-3.5 py-2 rounded-lg bg-white/[0.03] border border-border text-text-secondary hover:text-white hover:border-border-light hover:bg-white/[0.05] transition-all w-72 group"
        >
          <Search size={14} className="text-text-muted group-hover:text-text-secondary transition-colors" />
          <span className="text-sm">Search…</span>
          <kbd className="ml-auto flex items-center gap-0.5 px-1.5 py-0.5 text-[10px] rounded border border-border bg-black/40 text-text-muted">
            <Command size={10} />K
          </kbd>
        </button>

        {/* User menu */}
        <div className="relative" ref={menuRef}>
          <button
            onClick={() => setMenuOpen(!menuOpen)}
            className="flex items-center gap-3 p-1 pr-2 rounded-lg hover:bg-white/[0.04] transition-colors"
          >
            <div className="text-right hidden sm:block">
              <p className="text-sm font-medium text-white leading-tight">{user?.display_name || 'Admin'}</p>
              <p className="text-[11px] text-text-secondary capitalize leading-tight">{user?.role}</p>
            </div>
            <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-emerald to-emerald-dark flex items-center justify-center text-white text-xs font-semibold shrink-0">
              {user?.display_name?.charAt(0)?.toUpperCase() || 'A'}
            </div>
            <ChevronDown size={14} className="text-text-secondary" />
          </button>

          <AnimatePresence>
            {menuOpen && (
              <motion.div
                initial={{ opacity: 0, y: -4, scale: 0.98 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                exit={{ opacity: 0, y: -4, scale: 0.98 }}
                transition={{ duration: 0.12 }}
                className="absolute right-0 top-full mt-2 w-56 glass-strong rounded-xl p-1 shadow-2xl"
              >
                <div className="px-3 py-2.5 border-b border-border mb-1">
                  <p className="text-sm font-medium text-white truncate">{user?.display_name}</p>
                  <p className="text-xs text-text-secondary truncate">{user?.email}</p>
                </div>
                <button
                  onClick={() => { setMenuOpen(false); signOut(); }}
                  className="w-full flex items-center gap-2.5 px-3 py-2 rounded-lg text-sm text-text-secondary hover:text-red-400 hover:bg-red-500/10 transition-colors"
                >
                  <LogOut size={14} />
                  Sign out
                </button>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </div>
    </header>
  );
}
