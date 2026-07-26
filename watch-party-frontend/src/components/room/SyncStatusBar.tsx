import { HiOutlineSignal, HiOutlineClock, HiOutlineUserCircle } from 'react-icons/hi2';
import { GlassCard } from '../cards/GlassCard';
import type { Room } from '../../types/room';
import type { User } from '../../types/user';

interface SyncStatusBarProps {
  room: Room;
  controller: User | undefined;
}

function latencyQuality(ms: number): { label: string; color: string } {
  if (ms < 60) return { label: 'Excellent', color: 'text-emerald-400' };
  if (ms < 150) return { label: 'Good', color: 'text-amber-400' };
  return { label: 'Poor', color: 'text-red-400' };
}

export function SyncStatusBar({ room, controller }: SyncStatusBarProps) {
  const quality = latencyQuality(room.latencyMs);

  return (
    <GlassCard className="mt-4 flex flex-wrap items-center gap-6 px-5 py-3.5 text-sm">
      <div className="flex items-center gap-2 text-zinc-400">
        <HiOutlineSignal className={quality.color} />
        <span className={quality.color}>{room.latencyMs}ms</span>
        <span className="text-zinc-600">·</span>
        <span>{quality.label} connection</span>
      </div>

      <div className="flex items-center gap-2 text-zinc-400">
        <HiOutlineClock />
        Room status:
        <span className="font-medium capitalize text-white">{room.connectionStatus}</span>
      </div>

      {controller && (
        <div className="flex items-center gap-2 text-zinc-400">
          <HiOutlineUserCircle />
          Controller:
          <span className="font-medium text-white">{controller.username}</span>
        </div>
      )}
    </GlassCard>
  );
}
