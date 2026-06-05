import { NavLink } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import {
  LayoutDashboard, Music, Mic2, Album, ListMusic,
  Podcast, Flag, Users, Tags, BarChart3, Settings,
  ChevronLeft, ChevronRight, LogOut, Music2,
} from 'lucide-react';
import { cn } from '@/lib/utils';
import { useUIStore } from '@/store';
import { useAuth } from '@/hooks';

const menuItems = [
  { icon: LayoutDashboard, label: 'Dashboard', path: '/admin' },
  { icon: Music, label: 'Tracks', path: '/admin/tracks' },
  { icon: Mic2, label: 'Artists', path: '/admin/artists' },
  { icon: Album, label: 'Albums', path: '/admin/albums' },
  { icon: ListMusic, label: 'Playlists', path: '/admin/playlists' },
  { icon: Podcast, label: 'Podcasts', path: '/admin/podcasts' },
  { icon: Flag, label: 'Reports', path: '/admin/reports' },
  { icon: Users, label: 'Users', path: '/admin/users' },
  { icon: Tags, label: 'Categories', path: '/admin/categories' },
  { icon: BarChart3, label: 'Analytics', path: '/admin/analytics' },
  { icon: Settings, label: 'Settings', path: '/admin/settings' },
];

export function Sidebar() {
  const { sidebarCollapsed, toggleSidebar } = useUIStore();
  const { signOut } = useAuth();

  return (
    <motion.aside
      animate={{ width: sidebarCollapsed ? 72 : 256 }}
      transition={{ duration: 0.25, ease: [0.16, 1, 0.3, 1] }}
      className="fixed left-0 top-0 h-screen bg-amoled-secondary border-r border-border-light z-50 flex flex-col"
    >
      {/* Brand header */}
      <div className="flex items-center gap-3 px-4 h-16 border-b border-border-light shrink-0">
        <AnimatePresence mode="wait">
          {!sidebarCollapsed && (
            <motion.div
              initial={{ opacity: 0, x: -8 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -8 }}
              transition={{ duration: 0.15 }}
              className="flex items-center gap-2 min-w-0"
            >
              <div className="w-7 h-7 rounded-lg bg-gradient-to-br from-emerald to-emerald-dark flex items-center justify-center shrink-0">
                <Music2 size={15} className="text-white" />
              </div>
              <span className="text-sm font-semibold tracking-tight text-white truncate">
                <span className="text-emerald">Halal</span>Tune
              </span>
            </motion.div>
          )}
        </AnimatePresence>
        <button
          onClick={toggleSidebar}
          className={cn(
            'ml-auto p-1.5 rounded-lg hover:bg-white/5 text-text-secondary hover:text-white transition-all shrink-0',
            sidebarCollapsed && 'mx-auto'
          )}
        >
          {sidebarCollapsed ? <ChevronRight size={16} /> : <ChevronLeft size={16} />}
        </button>
      </div>

      {/* Navigation */}
      <nav className="flex-1 py-4 px-3 space-y-0.5 overflow-y-auto">
        {menuItems.map((item, i) => (
          <NavLink
            key={item.path}
            to={item.path}
            end={item.path === '/admin'}
            className={({ isActive }) =>
              cn(
                'group relative flex items-center gap-3 px-2.5 py-2 rounded-lg transition-all duration-150',
                'hover:bg-white/[0.04]',
                isActive
                  ? 'bg-emerald/10 text-emerald'
                  : 'text-text-secondary hover:text-white'
              )
            }
          >
            {({ isActive }) => (
              <>
                {isActive && (
                  <motion.div
                    layoutId="sidebar-active"
                    className="absolute left-0 top-1/2 -translate-y-1/2 w-0.5 h-5 bg-emerald rounded-r-full"
                    transition={{ duration: 0.25 }}
                  />
                )}
                <item.icon
                  size={18}
                  className={cn(
                    'shrink-0 transition-colors',
                    isActive ? 'text-emerald' : 'group-hover:text-white'
                  )}
                />
                <AnimatePresence mode="wait">
                  {!sidebarCollapsed && (
                    <motion.span
                      initial={{ opacity: 0, x: -8 }}
                      animate={{ opacity: 1, x: 0 }}
                      exit={{ opacity: 0, x: -8 }}
                      transition={{ duration: 0.12 }}
                      className="text-sm font-medium truncate"
                    >
                      {item.label}
                    </motion.span>
                  )}
                </AnimatePresence>
              </>
            )}
          </NavLink>
        ))}
      </nav>

      {/* Sign out */}
      <div className="p-3 border-t border-border-light shrink-0">
        <button
          onClick={signOut}
          className={cn(
            'flex items-center gap-3 px-2.5 py-2 w-full rounded-lg text-text-secondary hover:text-red-400 hover:bg-red-500/10 transition-all duration-150',
            sidebarCollapsed && 'justify-center'
          )}
        >
          <LogOut size={18} className="shrink-0" />
          <AnimatePresence mode="wait">
            {!sidebarCollapsed && (
              <motion.span
                initial={{ opacity: 0, x: -8 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -8 }}
                transition={{ duration: 0.12 }}
                className="text-sm font-medium"
              >
                Sign Out
              </motion.span>
            )}
          </AnimatePresence>
        </button>
      </div>
    </motion.aside>
  );
}
