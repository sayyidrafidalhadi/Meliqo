import { type LucideIcon, Inbox } from 'lucide-react';
import { motion } from 'framer-motion';

interface EmptyStateProps {
  icon?: LucideIcon;
  title: string;
  description?: string;
  action?: React.ReactNode;
}

export function EmptyState({ icon: Icon = Inbox, title, description, action }: EmptyStateProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 8 }}
      animate={{ opacity: 1, y: 0 }}
      className="glass rounded-xl flex flex-col items-center justify-center py-20 px-6"
    >
      <div className="w-14 h-14 rounded-2xl bg-white/[0.04] border border-border flex items-center justify-center mb-4">
        <Icon size={24} className="text-text-muted" />
      </div>
      <h3 className="text-base font-medium text-white mb-1">{title}</h3>
      {description && <p className="text-sm text-text-secondary mb-5 text-center max-w-sm">{description}</p>}
      {action}
    </motion.div>
  );
}
