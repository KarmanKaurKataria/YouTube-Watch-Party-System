import { useState } from 'react';
import { ParticipantList } from '../../components/participants/ParticipantList';
import { RoleManagementModal } from '../../components/modals/RoleManagementModal';
import { useRoomStore } from '../../store/useRoomStore';
import { useAuthStore } from '../../store/useAuthStore';
import { socketEvents } from '../../socket/socketEvents';
import type { User } from '../../types/user';

export function ParticipantsPage() {
  const room = useRoomStore((s) => s.room)!;
  const assignRole = useRoomStore((s) => s.assignRole);
  const removeParticipant = useRoomStore((s) => s.removeParticipant);
  const username = useAuthStore((s) => s.username);
  const currentUser = room.participants.find((p) => p.username === username) ?? room.participants[0];
  const [manageTarget, setManageTarget] = useState<User | null>(null);

  return (
    <div className="mx-auto max-w-2xl">
      <h1 className="mb-6 text-xl font-semibold text-white">Participants</h1>
      <div className="h-[70vh]">
        <ParticipantList
          participants={room.participants}
          currentControllerId={room.video.lastUpdatedBy}
          isHostViewer={currentUser.role === 'host'}
          onManage={setManageTarget}
        />
      </div>
      <RoleManagementModal
        isOpen={!!manageTarget}
        onClose={() => setManageTarget(null)}
        user={manageTarget}
        onAssignRole={(userId, role) => {
          assignRole(userId, role);
          socketEvents.assignRole({ roomId: room.id, userId, role });
        }}
        onTransferHost={(userId) => {
          assignRole(userId, 'host');
          assignRole(currentUser.id, 'moderator');
        }}
        onRemove={(userId) => {
          removeParticipant(userId);
          socketEvents.removeParticipant({ roomId: room.id, userId });
        }}
      />
    </div>
  );
}
