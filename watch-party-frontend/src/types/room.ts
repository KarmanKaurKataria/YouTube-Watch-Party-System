import type { User } from './user';

export type ConnectionStatus = 'connected' | 'reconnecting' | 'disconnected';

export interface VideoState {
  videoId: string;
  title: string;
  thumbnailUrl: string;
  isPlaying: boolean;
  currentTime: number;
  duration: number;
  lastUpdatedBy: string;
}

export interface Room {
  id: string;
  name: string;
  inviteCode: string;
  createdAt: string;
  hostId: string;
  participants: User[];
  video: VideoState;
  connectionStatus: ConnectionStatus;
  latencyMs: number;
}

export interface ActivityEvent {
  id: string;
  type:
    | 'user_joined'
    | 'user_left'
    | 'video_played'
    | 'video_paused'
    | 'video_seeked'
    | 'video_changed'
    | 'role_changed'
    | 'host_transferred'
    | 'participant_removed';
  message: string;
  timestamp: string;
}
