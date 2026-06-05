import { motion } from 'framer-motion';
import { Users, Music, TrendingUp, Headphones, BarChart3 } from 'lucide-react';
import { StatCard, PageHeader } from '@/components/ui';
import { useDashboardStats } from '@/hooks';
import { formatNumber } from '@/lib/utils';

export function AnalyticsPage() {
  const { data: stats, isLoading } = useDashboardStats();

  return (
    <div className="space-y-6">
      <PageHeader title="Analytics" description="Detailed platform metrics and insights" icon={BarChart3} />

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        {[
          { label: 'Total Users', value: stats?.total_users, icon: Users },
          { label: 'Active Listeners', value: stats?.active_listeners, icon: Headphones },
          { label: 'Streams Today', value: stats?.streams_today, icon: TrendingUp },
          { label: 'Total Tracks', value: stats?.total_tracks, icon: Music },
        ].map((cfg, i) => (
          <motion.div
            key={cfg.label}
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: i * 0.04 }}
          >
            <StatCard
              title={cfg.label}
              value={isLoading ? '—' : formatNumber(cfg.value ?? 0)}
              icon={cfg.icon}
            />
          </motion.div>
        ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-5">
        {['Stream Metrics', 'User Retention'].map((title, i) => (
          <motion.div
            key={title}
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3 + i * 0.05 }}
            className="glass rounded-xl p-5"
          >
            <h2 className="text-sm font-semibold text-white mb-4">{title}</h2>
            <div className="h-64 flex items-center justify-center text-text-muted text-sm">
              Chart will render with Recharts
            </div>
          </motion.div>
        ))}
      </div>
    </div>
  );
}
