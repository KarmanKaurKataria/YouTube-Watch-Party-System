import { motion } from 'framer-motion';
import { HiOutlineClock, HiUserPlus, HiUserMinus, HiOutlinePlay, HiOutlinePause, HiOutlineFilm, HiOutlineShieldCheck } from 'react-icons/hi2';
import { GiCrown } from 'react-icons/gi';
import type { ActivityEvent } from '../../types/room';
import { formatRelativeTime } from '../../utils/formatTime';
import { GlassCard } from '../cards/GlassCard';

const ICONS: Record<ActivityEvent['type'], React.ReactNode> = {
  user_joined: <HiUserPlus className="text-emerald-400" />,
  user_left: <HiUserMinus className="text-zinc-500" />,
  video_played: <HiOutlinePlay className="text-primary" />,
  video_paused: <HiOutlinePause className="text-amber-400" />,
  video_seeked: <HiOutlineFilm className="text-accent" />,
  video_changed: <HiOutlineFilm className="text-accent" />,
  role_changed: <HiOutlineShieldCheck className="text-secondary" />,
  host_transferred: <GiCrown className="text-role-host" />,
  participant_removed: <HiUserMinus className="text-red-400" />,
};

export function ActivityPanel({ events }: { events: ActivityEvent[] }) {
  return (
    <GlassCard className="flex h-full flex-col p-5">
      <div className="mb-4 flex items-center gap-2 text-sm font-semibold text-white">
        <HiOutlineClock />
        Activity Timeline
      </div>

      <div className="relative flex-1 space-y-5 overflow-y-auto pl-1">
        <div className="absolute bottom-2 left-[15px] top-2 w-px bg-border" />
        {events.map((event, i) => (
          <motion.div
            key={event.id}
            initial={{ opacity: 0, x: -10 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: i * 0.03 }}
            className="relative flex gap-3 pl-0"
          >
            <div className="z-10 flex h-8 w-8 flex-shrink-0 items-center justify-center rounded-full border border-border bg-bg-card text-sm">
              {ICONS[event.type]}
            </div>
            <div className="pt-1">
              <p className="text-sm text-zinc-300">{event.message}</p>
              <p className="mt-0.5 text-xs text-zinc-600">{formatRelativeTime(event.timestamp)}</p>
            </div>
          </motion.div>
        ))}
      </div>
    </GlassCard>
  );
}
