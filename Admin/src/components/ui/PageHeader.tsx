import { type LucideIcon } from 'lucide-react';
import { motion } from 'framer-motion';

interface PageHeaderProps {
  title: string;
  description?: string;
  icon?: LucideIcon;
  action?: React.ReactNode;
}

export function PageHeader({ title, description, icon: Icon, action }: PageHeaderProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: -4 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.2 }}
      className="flex items-end justify-between gap-4 mb-6"
    >
      <div>
        <h1 className="text-2xl font-semibold tracking-tight text-white flex items-center gap-2.5">
          {Icon && (
            <span className="inline-flex items-center justify-center w-8 h-8 rounded-lg bg-white/[0.04] border border-border">
              <Icon size={16} className="text-emerald" />
            </span>
          )}
          {title}
        </h1>
        {description && <p className="text-sm text-text-secondary mt-1.5">{description}</p>}
      </div>
      {action}
    </motion.div>
  );
}
