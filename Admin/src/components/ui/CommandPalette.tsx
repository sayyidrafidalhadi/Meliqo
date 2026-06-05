import { useState, useEffect, useCallback } from 'react';
import { useNavigate } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { Search, Command, CornerDownLeft } from 'lucide-react';
import { useUIStore } from '@/store';
import type { LucideIcon } from 'lucide-react';
import {
  LayoutDashboard, Music, Mic2, Album, ListMusic,
  Podcast, Flag, Users, Tags, BarChart3, Settings,
} from 'lucide-react';

const iconMap: Record<string, LucideIcon> = {
  LayoutDashboard, Music, Mic2, Album, ListMusic,
  Podcast, Flag, Users, Tags, BarChart3, Settings,
};

const items = [
  { label: 'Dashboard', path: '/admin', icon: 'LayoutDashboard', group: 'Overview' },
  { label: 'Tracks', path: '/admin/tracks', icon: 'Music', group: 'Content' },
  { label: 'Artists', path: '/admin/artists', icon: 'Mic2', group: 'Content' },
  { label: 'Albums', path: '/admin/albums', icon: 'Album', group: 'Content' },
  { label: 'Playlists', path: '/admin/playlists', icon: 'ListMusic', group: 'Content' },
  { label: 'Podcasts', path: '/admin/podcasts', icon: 'Podcast', group: 'Content' },
  { label: 'Categories', path: '/admin/categories', icon: 'Tags', group: 'Content' },
  { label: 'Reports', path: '/admin/reports', icon: 'Flag', group: 'Moderation' },
  { label: 'Users', path: '/admin/users', icon: 'Users', group: 'Moderation' },
  { label: 'Analytics', path: '/admin/analytics', icon: 'BarChart3', group: 'Insights' },
  { label: 'Settings', path: '/admin/settings', icon: 'Settings', group: 'System' },
];

export function CommandPalette() {
  const { commandPaletteOpen, setCommandPaletteOpen } = useUIStore();
  const [query, setQuery] = useState('');
  const [selectedIndex, setSelectedIndex] = useState(0);
  const navigate = useNavigate();

  const filtered = items.filter((item) =>
    item.label.toLowerCase().includes(query.toLowerCase())
  );

  const handleKeyDown = useCallback(
    (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key === 'k') {
        e.preventDefault();
        setCommandPaletteOpen(!commandPaletteOpen);
      }
    },
    [commandPaletteOpen, setCommandPaletteOpen]
  );

  useEffect(() => {
    document.addEventListener('keydown', handleKeyDown);
    return () => document.removeEventListener('keydown', handleKeyDown);
  }, [handleKeyDown]);

  // Group by group name
  const groups = filtered.reduce<Record<string, typeof items>>((acc, item) => {
    if (!acc[item.group]) acc[item.group] = [];
    acc[item.group].push(item);
    return acc;
  }, {});

  const handleSelect = (path: string) => {
    navigate(path);
    setCommandPaletteOpen(false);
    setQuery('');
    setSelectedIndex(0);
  };

  const handleKeyNavigation = (e: React.KeyboardEvent) => {
    if (e.key === 'ArrowDown') {
      e.preventDefault();
      setSelectedIndex((i) => Math.min(i + 1, filtered.length - 1));
    } else if (e.key === 'ArrowUp') {
      e.preventDefault();
      setSelectedIndex((i) => Math.max(i - 1, 0));
    } else if (e.key === 'Enter' && filtered[selectedIndex]) {
      handleSelect(filtered[selectedIndex].path);
    }
  };

  // Reset selected index when filter changes
  useEffect(() => {
    setSelectedIndex(0);
  }, [query]);

  return (
    <AnimatePresence>
      {commandPaletteOpen && (
        <div className="fixed inset-0 z-[200] flex items-start justify-center pt-[12vh]">
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.15 }}
            className="absolute inset-0 bg-black/75 backdrop-blur-md"
            onClick={() => setCommandPaletteOpen(false)}
          />
          <motion.div
            initial={{ opacity: 0, scale: 0.96, y: -12 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.96, y: -12 }}
            transition={{ duration: 0.18, ease: [0.16, 1, 0.3, 1] }}
            className="relative w-full max-w-xl glass-strong rounded-2xl shadow-2xl overflow-hidden"
          >
            <div className="flex items-center gap-3 px-4 py-3.5 border-b border-border">
              <Search size={16} className="text-text-muted" />
              <input
                autoFocus
                type="text"
                placeholder="Type a page name or search…"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                onKeyDown={handleKeyNavigation}
                className="flex-1 bg-transparent text-sm text-white placeholder-text-muted focus:outline-none"
              />
              <kbd className="flex items-center gap-0.5 px-1.5 py-0.5 text-[10px] rounded border border-border bg-black/40 text-text-muted">
                <Command size={10} />K
              </kbd>
            </div>

            <div className="p-2 max-h-80 overflow-y-auto">
              {Object.entries(groups).map(([group, groupItems]) => (
                <div key={group} className="mb-1 last:mb-0">
                  <p className="px-3 pt-2 pb-1 text-[10px] font-semibold text-text-muted uppercase tracking-wider">
                    {group}
                  </p>
                  {groupItems.map((item) => {
                    const Icon = iconMap[item.icon];
                    const globalIndex = filtered.indexOf(item);
                    return (
                      <button
                        key={item.path}
                        onClick={() => handleSelect(item.path)}
                        onMouseEnter={() => setSelectedIndex(globalIndex)}
                        className={`w-full flex items-center gap-3 px-3 py-2 rounded-lg text-sm transition-colors ${
                          globalIndex === selectedIndex
                            ? 'bg-white/[0.06] text-white'
                            : 'text-text-secondary hover:bg-white/[0.03]'
                        }`}
                      >
                        {Icon && <Icon size={15} className="text-text-muted" />}
                        <span className="flex-1 text-left">{item.label}</span>
                        {globalIndex === selectedIndex && (
                          <CornerDownLeft size={12} className="text-text-muted" />
                        )}
                      </button>
                    );
                  })}
                </div>
              ))}
              {filtered.length === 0 && (
                <p className="px-3 py-10 text-center text-text-secondary text-sm">
                  No results for "{query}"
                </p>
              )}
            </div>

            <div className="px-4 py-2.5 border-t border-border flex items-center gap-4 text-[11px] text-text-muted">
              <span className="flex items-center gap-1.5">
                <kbd className="px-1.5 py-0.5 rounded border border-border bg-black/40">↑↓</kbd>
                Navigate
              </span>
              <span className="flex items-center gap-1.5">
                <kbd className="px-1.5 py-0.5 rounded border border-border bg-black/40">↵</kbd>
                Select
              </span>
              <span className="flex items-center gap-1.5">
                <kbd className="px-1.5 py-0.5 rounded border border-border bg-black/40">esc</kbd>
                Close
              </span>
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}
