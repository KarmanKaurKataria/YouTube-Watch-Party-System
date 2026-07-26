import axios from 'axios';
import type { Room } from '../types/room';
import type { User } from '../types/user';
import { getAvatarUrl } from '../utils/avatar';

const API_URL = import.meta.env.VITE_API_URL || import.meta.env.VITE_API_BASE_URL || 'http://localhost:5000';
const DEFAULT_VIDEO_ID = 'jNQXAC9IVRw';

function extractYouTubeVideoId(value: string | null | undefined): string {
  if (!value) return DEFAULT_VIDEO_ID;
  const trimmed = value.trim();
  const regex = /(?:youtu\.be\/|youtube\.com\/(?:watch\?(?:.*&)?v=|embed\/|v\/))([A-Za-z0-9_-]{11})/;
  const match = trimmed.match(regex);
  if (match?.[1]) return match[1];
  return trimmed.length === 11 ? trimmed : DEFAULT_VIDEO_ID;
}

function normalizeRole(role?: string): 'host' | 'moderator' | 'participant' | 'viewer' {
  if (!role) return 'participant';
  const upper = role.toUpperCase();
  if (upper === 'HOST') return 'host';
  if (upper === 'MEMBER') return 'participant';
  if (upper === 'MODERATOR') return 'moderator';
  if (upper === 'VIEWER') return 'viewer';
  return 'participant';
}

function normalizeParticipant(participant: any): User {
  const username = participant.user?.username || participant.username || 'Guest';

  return {
    id: participant.user?.id || participant.id || crypto.randomUUID(),
    username,
    avatarUrl: getAvatarUrl(username),
    role: normalizeRole(participant.role),
    isOnline: true,
    isSpeaking: false,
    joinedAt: participant.joinedAt || new Date().toISOString(),
  };
}

function normalizeRoom(room: any): Room {
  const participants: User[] = Array.isArray(room.participants)
    ? room.participants.map(normalizeParticipant)
    : [];

  const host = participants.find((participant) => participant.role === 'host') || participants[0];
  const videoId = extractYouTubeVideoId(room.currentVideo);

  return {
    id: room.id,
    name: room.title || room.name || 'Watch Party',
    inviteCode: room.code || room.inviteCode,
    createdAt: room.createdAt || new Date().toISOString(),
    hostId: host?.id || room.hostId || '',
    participants,
    video: {
      videoId,
      title: room.video?.title || 'Watch party video',
      thumbnailUrl: room.video?.thumbnailUrl || `https://i.ytimg.com/vi/${videoId}/hqdefault.jpg`,
      isPlaying: room.video?.isPlaying ?? room.isPlaying ?? false,
      currentTime: room.video?.currentTime ?? room.playbackTime ?? 0,
      duration: room.video?.duration ?? 0,
      lastUpdatedBy: room.video?.lastUpdatedBy || host?.id || '',
    },
    connectionStatus: 'connected',
    latencyMs: room.latencyMs ?? 0,
  };
}

export const roomService = {
  async createRoom(roomName: string, hostUsername: string): Promise<Room> {
    try {
      const response = await axios.post(`${API_URL}/api/rooms/create`, {
        title: roomName,
        userId: hostUsername,
      });

      const room = response.data.room || response.data;
      return normalizeRoom(room);
    } catch (error: any) {
      console.error('SERVER ERROR RESPONSE:', error.response?.data);
      throw new Error(error.response?.data?.error || 'Failed to create room');
    }
  },

  async joinRoom(roomCode: string, username: string): Promise<Room> {
    try {
      const response = await axios.post(`${API_URL}/api/rooms/join`, {
        code: roomCode,
        username,
      });
      const room = response.data.room || response.data;
      return normalizeRoom(room);
    } catch (error: any) {
      console.error('Error joining room:', error.response?.data || error.message);
      const message = error.response?.data?.error || 'Room not found. Check code again.';
      throw new Error(message);
    }
  },

  async fetchRoom(roomId: string): Promise<Room> {
    try {
      const response = await axios.get(`${API_URL}/api/rooms/${roomId}`);
      const room = response.data.room || response.data;
      return normalizeRoom(room);
    } catch (error: any) {
      console.error('Error fetching room:', error.response?.data || error.message);
      throw new Error('Could not fetch room details.');
    }
  },
};
