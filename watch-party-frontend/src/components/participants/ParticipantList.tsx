import { AnimatePresence } from 'framer-motion';
import { HiOutlineUserGroup } from 'react-icons/hi2';
import type { User } from '../../types/user';
import { ParticipantItem } from './ParticipantItem';
import { GlassCard } from '../cards/GlassCard';

interface ParticipantListProps {
  participants: User[];
  currentControllerId: string;
  isHostViewer: boolean;
  onManage: (user: User) => void;
}

export function ParticipantList({ participants, currentControllerId, isHostViewer, onManage }: ParticipantListProps) {
  return (
    <GlassCard className="flex h-full flex-col p-4">
      <div className="mb-3 flex items-center justify-between px-1">
        <div className="flex items-center gap-2 text-sm font-semibold text-white">
          <HiOutlineUserGroup />
          Participants
        </div>
        <span className="rounded-full bg-bg-card px-2 py-0.5 text-xs text-zinc-400">{participants.length}</span>
      </div>

      <div className="flex-1 space-y-0.5 overflow-y-auto">
        <AnimatePresence initial={false}>
          {participants.map((user) => (
            <ParticipantItem
              key={user.id}
              user={user}
              isHostViewer={isHostViewer}
              isCurrentController={user.id === currentControllerId}
              onManage={onManage}
            />
          ))}
        </AnimatePresence>
      </div>
    </GlassCard>
  );
}
