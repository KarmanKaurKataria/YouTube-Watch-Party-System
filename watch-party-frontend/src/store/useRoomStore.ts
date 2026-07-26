import { create } from 'zustand';
import type { Room, ConnectionStatus, ActivityEvent } from '../types/room';
import type { User, RoleType } from '../types/user';
import { MOCK_ACTIVITY } from '../services/mockData';

interface RoomState {
  room: Room | null;
  activity: ActivityEvent[];
  setRoom: (room: Room) => void;
  clearRoom: () => void;
  setConnectionStatus: (status: ConnectionStatus) => void;
  setPlaying: (isPlaying: boolean) => void;
  setCurrentTime: (time: number) => void;
  changeVideo: (videoId: string, title: string, thumbnailUrl: string) => void;
  assignRole: (userId: string, role: RoleType) => void;
  removeParticipant: (userId: string) => void;
  addParticipant: (user: User) => void;
  pushActivity: (event: Omit<ActivityEvent, 'id' | 'timestamp'>) => void;
}

export const useRoomStore = create<RoomState>((set, get) => ({
  room: null,
  activity: MOCK_ACTIVITY,

  setRoom: (room) => set({ room }),
  clearRoom: () => set({ room: null }),

  setConnectionStatus: (connectionStatus) =>
    set((state) => (state.room ? { room: { ...state.room, connectionStatus } } : state)),

  setPlaying: (isPlaying) => {
    set((state) =>
      state.room ? { room: { ...state.room, video: { ...state.room.video, isPlaying } } } : state
    );
    get().pushActivity({
      type: isPlaying ? 'video_played' : 'video_paused',
      message: isPlaying ? 'Host resumed playback' : 'Host paused the video',
    });
  },

  setCurrentTime: (currentTime) =>
    set((state) =>
      state.room ? { room: { ...state.room, video: { ...state.room.video, currentTime } } } : state
    ),

  changeVideo: (videoId, title, thumbnailUrl) => {
    set((state) =>
      state.room
        ? {
            room: {
              ...state.room,
              video: { ...state.room.video, videoId, title, thumbnailUrl, currentTime: 0, isPlaying: true },
            },
          }
        : state
    );
    get().pushActivity({ type: 'video_changed', message: `Video changed to "${title}"` });
  },

  assignRole: (userId, role) => {
    set((state) =>
      state.room
        ? {
            room: {
              ...state.room,
              participants: state.room.participants.map((p) => (p.id === userId ? { ...p, role } : p)),
            },
          }
        : state
    );
    const user = get().room?.participants.find((p) => p.id === userId);
    get().pushActivity({ type: 'role_changed', message: `${user?.username ?? 'A user'} is now ${role}` });
  },

  removeParticipant: (userId) => {
    const user = get().room?.participants.find((p) => p.id === userId);
    set((state) =>
      state.room
        ? { room: { ...state.room, participants: state.room.participants.filter((p) => p.id !== userId) } }
        : state
    );
    get().pushActivity({ type: 'participant_removed', message: `${user?.username ?? 'A user'} was removed` });
  },

  addParticipant: (user) => {
    set((state) =>
      state.room ? { room: { ...state.room, participants: [...state.room.participants, user] } } : state
    );
    get().pushActivity({ type: 'user_joined', message: `${user.username} joined the room` });
  },

  pushActivity: (event) =>
    set((state) => ({
      activity: [
        { ...event, id: crypto.randomUUID(), timestamp: new Date().toISOString() },
        ...state.activity,
      ],
    })),
}));
