import { motion } from 'framer-motion';
import { HiOutlineEllipsisVertical } from 'react-icons/hi2';
import { GiCrown } from 'react-icons/gi';
import type { User } from '../../types/user';
import { RoleBadge } from '../badges/RoleBadge';

interface ParticipantItemProps {
  user: User;
  isHostViewer: boolean;
  isCurrentController: boolean;
  onManage: (user: User) => void;
}

export function ParticipantItem({ user, isHostViewer, isCurrentController, onManage }: ParticipantItemProps) {
  return (
    <motion.div
      layout
      initial={{ opacity: 0, x: 12 }}
      animate={{ opacity: 1, x: 0 }}
      exit={{ opacity: 0, x: -12 }}
      className="group flex items-center gap-3 rounded-xl px-2 py-2.5 transition-colors hover:bg-white/5"
    >
      <div className="relative flex-shrink-0">
        <img src={user.avatarUrl} alt={user.username} className="h-10 w-10 rounded-full border border-border object-cover" />
        <span
          className={`absolute -bottom-0.5 -right-0.5 h-3 w-3 rounded-full border-2 border-bg-card ${
            user.isOnline ? 'bg-emerald-400' : 'bg-zinc-600'
          }`}
        />
        {user.isSpeaking && (
          <motion.span
            className="absolute -inset-1 rounded-full border-2 border-accent"
            animate={{ scale: [1, 1.15, 1], opacity: [0.8, 0.3, 0.8] }}
            transition={{ duration: 1.2, repeat: Infinity }}
          />
        )}
        {user.role === 'host' && (
          <span className="absolute -top-1.5 -left-1.5 text-role-host text-xs drop-shadow">
            <GiCrown />
          </span>
        )}
      </div>

      <div className="min-w-0 flex-1">
        <div className="flex items-center gap-1.5">
          <span className="truncate text-sm font-medium text-white">{user.username}</span>
          {isCurrentController && <span className="h-1.5 w-1.5 rounded-full bg-accent" title="Currently controlling playback" />}
        </div>
        <div className="mt-1">
          <RoleBadge role={user.role} size="sm" />
        </div>
      </div>

      {isHostViewer && user.role !== 'host' && (
        <button
          onClick={() => onManage(user)}
          className="flex h-8 w-8 flex-shrink-0 items-center justify-center rounded-lg text-zinc-500 opacity-0 transition-opacity hover:bg-white/10 hover:text-white group-hover:opacity-100"
          aria-label={`Manage ${user.username}`}
        >
          <HiOutlineEllipsisVertical />
        </button>
      )}
    </motion.div>
  );
}
