import { motion } from 'framer-motion';
import { type LucideIcon, TrendingUp, TrendingDown } from 'lucide-react';
import { cn } from '@/lib/utils';

interface StatCardProps {
  title: string;
  value: string | number;
  icon: LucideIcon;
  trend?: { value: number; positive: boolean };
  accent?: 'emerald' | 'purple' | 'blue' | 'amber';
  className?: string;
}

const accentMap = {
  emerald: 'from-emerald/10 to-emerald/[0.02] text-emerald border-emerald/10',
  purple: 'from-purple-500/10 to-purple-500/[0.02] text-purple-400 border-purple-500/10',
  blue: 'from-blue-500/10 to-blue-500/[0.02] text-blue-400 border-blue-500/10',
  amber: 'from-amber-500/10 to-amber-500/[0.02] text-amber-400 border-amber-500/10',
};

export function StatCard({ title, value, icon: Icon, trend, accent = 'emerald', className }: StatCardProps) {
  return (
    <motion.div
      whileHover={{ y: -2 }}
      transition={{ duration: 0.15 }}
      className={cn(
        'group glass rounded-xl p-5 relative overflow-hidden hover:border-border transition-colors',
        className
      )}
    >
      {/* Subtle gradient overlay */}
      <div className={cn(
        'absolute inset-0 bg-gradient-to-br opacity-50 pointer-events-none',
        accentMap[accent]
      )} />

      <div className="relative">
        <div className="flex items-start justify-between mb-3">
          <p className="text-xs font-medium text-text-secondary uppercase tracking-wider">{title}</p>
          <div className={cn(
            'p-2 rounded-lg border bg-black/30',
            accentMap[accent]
          )}>
            <Icon size={15} />
          </div>
        </div>

        <p className="text-2xl font-semibold tracking-tight text-white">{value}</p>

        {trend && (
          <div className="flex items-center gap-1.5 mt-2">
            <span className={cn(
              'inline-flex items-center gap-0.5 text-xs font-medium',
              trend.positive ? 'text-emerald' : 'text-red-400'
            )}>
              {trend.positive ? <TrendingUp size={11} /> : <TrendingDown size={11} />}
              {Math.abs(trend.value)}%
            </span>
            <span className="text-xs text-text-muted">vs last month</span>
          </div>
        )}
      </div>
    </motion.div>
  );
}
