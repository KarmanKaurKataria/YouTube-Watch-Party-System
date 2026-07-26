import type { RoleType } from './user';

export interface JoinRoomPayload {
  roomId: string;
  username: string;
}

export interface LeaveRoomPayload {
  roomId: string;
  userId: string;
}

export interface PlayPayload {
  roomId: string;
  currentTime: number;
}

export interface PausePayload {
  roomId: string;
  currentTime: number;
}

export interface SeekPayload {
  roomId: string;
  currentTime: number;
}

export interface ChangeVideoPayload {
  roomId: string;
  videoId: string;
}

export interface AssignRolePayload {
  roomId: string;
  userId: string;
  role: RoleType;
}

export interface RemoveParticipantPayload {
  roomId: string;
  userId: string;
}

/** Events emitted FROM the client TO the server */
export const CLIENT_EVENTS = {
  JOIN_ROOM: 'join_room',
  LEAVE_ROOM: 'leave_room',
  PLAY: 'play',
  PAUSE: 'pause',
  SEEK: 'seek',
  CHANGE_VIDEO: 'change_video',
  ASSIGN_ROLE: 'assign_role',
  REMOVE_PARTICIPANT: 'remove_participant',
} as const;

/** Events emitted FROM the server TO the client */
export const SERVER_EVENTS = {
  SYNC_STATE: 'sync_state',
  USER_JOINED: 'user_joined',
  USER_LEFT: 'user_left',
  ROLE_ASSIGNED: 'role_assigned',
  PARTICIPANT_REMOVED: 'participant_removed',
} as const;
