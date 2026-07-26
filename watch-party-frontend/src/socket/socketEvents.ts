import { getSocket } from './socketClient';
import { CLIENT_EVENTS } from '../types/socket';
import type {
  JoinRoomPayload,
  LeaveRoomPayload,
  PlayPayload,
  PausePayload,
  SeekPayload,
  ChangeVideoPayload,
  AssignRolePayload,
  RemoveParticipantPayload,
} from '../types/socket';

/**
 * Placeholder emitters matching the backend contract 1:1.
 * Because the real Socket.IO server isn't live yet during frontend
 * development, each function no-ops safely if the socket isn't connected —
 * the UI updates optimistically via the Zustand store instead.
 */
export const socketEvents = {
  joinRoom(payload: JoinRoomPayload) {
    emitIfConnected(CLIENT_EVENTS.JOIN_ROOM, payload);
  },
  leaveRoom(payload: LeaveRoomPayload) {
    emitIfConnected(CLIENT_EVENTS.LEAVE_ROOM, payload);
  },
  play(payload: PlayPayload) {
    emitIfConnected(CLIENT_EVENTS.PLAY, payload);
  },
  pause(payload: PausePayload) {
    emitIfConnected(CLIENT_EVENTS.PAUSE, payload);
  },
  seek(payload: SeekPayload) {
    emitIfConnected(CLIENT_EVENTS.SEEK, payload);
  },
  changeVideo(payload: ChangeVideoPayload) {
    emitIfConnected(CLIENT_EVENTS.CHANGE_VIDEO, payload);
  },
  assignRole(payload: AssignRolePayload) {
    emitIfConnected(CLIENT_EVENTS.ASSIGN_ROLE, payload);
  },
  removeParticipant(payload: RemoveParticipantPayload) {
    emitIfConnected(CLIENT_EVENTS.REMOVE_PARTICIPANT, payload);
  },
};

function emitIfConnected(event: string, payload: unknown) {
  const socket = getSocket();
  if (socket.connected) {
    socket.emit(event, payload);
  } else {
    // eslint-disable-next-line no-console
    console.info(`[socket:mock] would emit "${event}"`, payload);
  }
}
