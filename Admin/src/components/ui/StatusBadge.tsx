import { cn } from '@/lib/utils';

interface StatusBadgeProps {
  status: string;
  className?: string;
}

const statusStyles: Record<string, string> = {
  pending: 'bg-amber-500/10 text-amber-300 border-amber-500/20',
  reviewed: 'bg-blue-500/10 text-blue-300 border-blue-500/20',
  resolved: 'bg-emerald/10 text-emerald-light border-emerald/20',
  dismissed: 'bg-white/5 text-text-muted border-border',
  active: 'bg-emerald/10 text-emerald-light border-emerald/20',
  inactive: 'bg-white/5 text-text-muted border-border',
  banned: 'bg-red-500/10 text-red-400 border-red-500/20',
  published: 'bg-emerald/10 text-emerald-light border-emerald/20',
  draft: 'bg-white/5 text-text-muted border-border',
  featured: 'bg-purple-500/10 text-purple-300 border-purple-500/20',
  superadmin: 'bg-red-500/10 text-red-400 border-red-500/20',
  admin: 'bg-emerald/10 text-emerald-light border-emerald/20',
  moderator: 'bg-blue-500/10 text-blue-300 border-blue-500/20',
  creator: 'bg-purple-500/10 text-purple-300 border-purple-500/20',
  user: 'bg-white/5 text-text-secondary border-border',
};

export function StatusBadge({ status, className }: StatusBadgeProps) {
  return (
    <span
      className={cn(
        'inline-flex items-center px-2 py-0.5 rounded-md text-[11px] font-medium border capitalize whitespace-nowrap',
        statusStyles[status.toLowerCase()] || 'bg-white/5 text-text-secondary border-border',
        className
      )}
    >
      {status}
    </span>
  );
}
