import { useState, useEffect } from 'react';
import toast from 'react-hot-toast';
import { VideoPlayer } from '../../components/room/VideoPlayer';
import { SyncStatusBar } from '../../components/room/SyncStatusBar';
import { PermissionBanner } from '../../components/room/PermissionBanner';
import { VideoControls } from '../../components/room/VideoControls';
import { ParticipantList } from '../../components/participants/ParticipantList';
import { ChatPanel } from '../../components/chat/ChatPanel';
import { RoleManagementModal } from '../../components/modals/RoleManagementModal';
import { useRoomStore } from '../../store/useRoomStore';
import { useAuthStore } from '../../store/useAuthStore';
import { usePermissions } from '../../hooks/usePermissions';
import { socketEvents } from '../../socket/socketEvents';
import type { User } from '../../types/user';

export function RoomPage() {
  const room = useRoomStore((s) => s.room)!;
  const setPlaying = useRoomStore((s) => s.setPlaying);
  const setCurrentTime = useRoomStore((s) => s.setCurrentTime);
  const changeVideo = useRoomStore((s) => s.changeVideo);
  const assignRole = useRoomStore((s) => s.assignRole);
  const removeParticipant = useRoomStore((s) => s.removeParticipant);
  const username = useAuthStore((s) => s.username);

  const currentUser = room.participants.find((p) => p.username === username) ?? room.participants[0];
  const { canControlPlayback } = usePermissions(currentUser.role);
  const controller = room.participants.find((p) => p.id === room.video.lastUpdatedBy);

  const [showRipple, setShowRipple] = useState(false);
  const [manageTarget, setManageTarget] = useState<User | null>(null);

  useEffect(() => {
    if (!showRipple) return;
    const t = setTimeout(() => setShowRipple(false), 900);
    return () => clearTimeout(t);
  }, [showRipple]);

  function handlePlayPause() {
    if (!canControlPlayback) return;
    const nextPlaying = !room.video.isPlaying;
    setPlaying(nextPlaying);
    setShowRipple(true);
    toast.success(nextPlaying ? 'Playback resumed for everyone' : 'Playback paused for everyone');
    if (nextPlaying) socketEvents.play({ roomId: room.id, currentTime: room.video.currentTime });
    else socketEvents.pause({ roomId: room.id, currentTime: room.video.currentTime });
  }

  function handleSeek(time: number) {
    if (!canControlPlayback) return;
    setCurrentTime(time);
    setShowRipple(true);
    socketEvents.seek({ roomId: room.id, currentTime: time });
  }

  function handleChangeVideo() {
    if (!canControlPlayback) return;
    changeVideo('jNQXAC9IVRw', 'Me at the zoo', 'https://i.ytimg.com/vi/jNQXAC9IVRw/hqdefault.jpg');
    socketEvents.changeVideo({ roomId: room.id, videoId: 'jNQXAC9IVRw' });
    toast.success('Video changed for everyone');
  }

  return (
    <>
      <div className="grid gap-6 lg:grid-cols-[1fr_340px]">
        <div>
          <PermissionBanner role={currentUser.role} canControl={canControlPlayback} />
          <VideoPlayer video={room.video} showRipple={showRipple} />
          <VideoControls
            isPlaying={room.video.isPlaying}
            currentTime={room.video.currentTime}
            duration={room.video.duration}
            canControl={canControlPlayback}
            onPlayPause={handlePlayPause}
            onSeek={handleSeek}
            onChangeVideo={handleChangeVideo}
          />
          <SyncStatusBar room={room} controller={controller} />
        </div>

        <div className="flex h-[calc(100vh-8rem)] flex-col gap-6 lg:h-auto">
          <div className="h-72 lg:h-[42%]">
            <ParticipantList
              participants={room.participants}
              currentControllerId={room.video.lastUpdatedBy}
              isHostViewer={currentUser.role === 'host'}
              onManage={setManageTarget}
            />
          </div>
          <div className="flex-1">
            <ChatPanel />
          </div>
        </div>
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
    </>
  );
}
