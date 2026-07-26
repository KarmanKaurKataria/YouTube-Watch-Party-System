import { motion } from 'framer-motion';
import type { ConnectionStatus } from '../../types/room';
import { cn } from '../../utils/cn';

const STATUS_CONFIG: Record<ConnectionStatus, { label: string; dot: string; text: string }> = {
  connected: { label: 'Connected', dot: 'bg-emerald-400', text: 'text-emerald-400' },
  reconnecting: { label: 'Reconnecting', dot: 'bg-amber-400', text: 'text-amber-400' },
  disconnected: { label: 'Disconnected', dot: 'bg-red-400', text: 'text-red-400' },
};

export function StatusBadge({ status }: { status: ConnectionStatus }) {
  const config = STATUS_CONFIG[status];
  return (
    <div className="flex items-center gap-2 rounded-full border border-border bg-bg-card/60 px-3 py-1.5 text-xs">
      <span className="relative flex h-2 w-2">
        {status !== 'disconnected' && (
          <motion.span
            className={cn('absolute inline-flex h-full w-full rounded-full', config.dot)}
            animate={{ scale: [1, 2.2], opacity: [0.7, 0] }}
            transition={{ duration: 1.5, repeat: Infinity }}
          />
        )}
        <span className={cn('relative inline-flex h-2 w-2 rounded-full', config.dot)} />
      </span>
      <span className={config.text}>{config.label}</span>
    </div>
  );
}
