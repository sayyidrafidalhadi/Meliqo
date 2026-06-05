import { motion } from 'framer-motion';
import {
  Users, Music, Mic2, Disc3, ListMusic, Podcast,
  Flag, BarChart3, TrendingUp, Headphones,
} from 'lucide-react';
import { StatCard, PageHeader } from '@/components/ui';
import { useDashboardStats, useTopTracks, useTopArtists } from '@/hooks';
import { formatNumber, formatRelativeTime } from '@/lib/utils';

const statConfig = [
  { key: 'total_users', icon: Users, label: 'Total Users', accent: 'emerald' as const },
  { key: 'active_listeners', icon: Headphones, label: 'Active Listeners', accent: 'blue' as const },
  { key: 'streams_today', icon: TrendingUp, label: 'Streams Today', accent: 'purple' as const },
  { key: 'total_tracks', icon: Music, label: 'Total Tracks', accent: 'amber' as const },
  { key: 'total_artists', icon: Mic2, label: 'Total Artists', accent: 'emerald' as const },
  { key: 'total_albums', icon: Disc3, label: 'Total Albums', accent: 'blue' as const },
  { key: 'total_playlists', icon: ListMusic, label: 'Total Playlists', accent: 'purple' as const },
  { key: 'pending_reports', icon: Flag, label: 'Pending Reports', accent: 'amber' as const },
];

export function DashboardPage() {
  const { data: stats, isLoading } = useDashboardStats();

  return (
    <div className="space-y-6">
      <PageHeader
        title="Dashboard"
        description="Overview of your HalalTune ecosystem"
      />

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        {statConfig.map((cfg, i) => {
          const val = stats?.[cfg.key as keyof typeof stats] ?? 0;
          return (
            <motion.div
              key={cfg.key}
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.04, duration: 0.25 }}
            >
              <StatCard
                title={cfg.label}
                value={isLoading ? '—' : formatNumber(val)}
                icon={cfg.icon}
                accent={cfg.accent}
              />
            </motion.div>
          );
        })}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-5">
        <TopTracksWidget />
        <TopArtistsWidget />
      </div>
    </div>
  );
}

function TopTracksWidget() {
  const { data: tracks, isLoading } = useTopTracks();

  return (
    <motion.div
      initial={{ opacity: 0, y: 8 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: 0.4 }}
      className="glass rounded-xl p-5"
    >
      <div className="flex items-center justify-between mb-4">
        <h2 className="text-sm font-semibold text-white">Top Tracks</h2>
        <span className="text-[11px] text-text-muted uppercase tracking-wider">By plays</span>
      </div>
      <div className="space-y-1">
        {isLoading &&
          Array.from({ length: 5 }).map((_, i) => (
            <div key={i} className="h-12 rounded-lg animate-shimmer" />
          ))}
        {tracks?.map((track, i) => (
          <div
            key={track.id}
            className="flex items-center gap-3 p-2 rounded-lg hover:bg-white/[0.03] transition-colors"
          >
            <span className="w-5 text-center text-xs font-mono text-text-muted">{i + 1}</span>
            <div className="w-10 h-10 rounded-md bg-white/[0.04] flex items-center justify-center overflow-hidden shrink-0">
              {track.cover_url ? (
                <img src={track.cover_url} alt="" className="w-full h-full object-cover" />
              ) : (
                <Music size={14} className="text-text-muted" />
              )}
            </div>
            <div className="flex-1 min-w-0">
              <p className="text-sm font-medium text-white truncate">{track.title}</p>
              <p className="text-xs text-text-secondary truncate">{track.artist_name}</p>
            </div>
            <span className="text-xs text-text-muted tabular-nums">
              {formatNumber(track.plays_count)} plays
            </span>
          </div>
        ))}
        {!isLoading && tracks?.length === 0 && (
          <p className="text-center text-sm text-text-muted py-8">No data yet</p>
        )}
      </div>
    </motion.div>
  );
}

function TopArtistsWidget() {
  const { data: artists, isLoading } = useTopArtists();

  return (
    <motion.div
      initial={{ opacity: 0, y: 8 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: 0.45 }}
      className="glass rounded-xl p-5"
    >
      <div className="flex items-center justify-between mb-4">
        <h2 className="text-sm font-semibold text-white">Top Artists</h2>
        <span className="text-[11px] text-text-muted uppercase tracking-wider">By listeners</span>
      </div>
      <div className="space-y-1">
        {isLoading &&
          Array.from({ length: 5 }).map((_, i) => (
            <div key={i} className="h-12 rounded-lg animate-shimmer" />
          ))}
        {artists?.map((artist, i) => (
          <div
            key={artist.id}
            className="flex items-center gap-3 p-2 rounded-lg hover:bg-white/[0.03] transition-colors"
          >
            <span className="w-5 text-center text-xs font-mono text-text-muted">{i + 1}</span>
            <div className="w-10 h-10 rounded-full bg-white/[0.04] flex items-center justify-center overflow-hidden shrink-0">
              {artist.image_url ? (
                <img src={artist.image_url} alt="" className="w-full h-full object-cover" />
              ) : (
                <Mic2 size={14} className="text-text-muted" />
              )}
            </div>
            <div className="flex-1 min-w-0">
              <p className="text-sm font-medium text-white truncate">{artist.name}</p>
            </div>
            <span className="text-xs text-text-muted tabular-nums">
              {formatNumber(artist.monthly_listeners)}
            </span>
          </div>
        ))}
        {!isLoading && artists?.length === 0 && (
          <p className="text-center text-sm text-text-muted py-8">No data yet</p>
        )}
      </div>
    </motion.div>
  );
}
