import type { Room } from '../types/room';
import type { User } from '../types/user';
import type { ChatMessage } from '../types/chat';
import type { ActivityEvent } from '../types/room';
import { getAvatarUrl } from '../utils/avatar';

export const MOCK_USERS: User[] = [
  {
    id: 'u1',
    username: 'Aarav Sharma',
    avatarUrl: getAvatarUrl('Aarav Sharma'),
    role: 'host',
    isOnline: true,
    isSpeaking: false,
    joinedAt: new Date(Date.now() - 1000 * 60 * 42).toISOString(),
  },
  {
    id: 'u2',
    username: 'Priya Nair',
    avatarUrl: getAvatarUrl('Priya Nair'),
    role: 'moderator',
    isOnline: true,
    isSpeaking: true,
    joinedAt: new Date(Date.now() - 1000 * 60 * 30).toISOString(),
  },
  {
    id: 'u3',
    username: 'Rohan Mehta',
    avatarUrl: getAvatarUrl('Rohan Mehta'),
    role: 'participant',
    isOnline: true,
    isSpeaking: false,
    joinedAt: new Date(Date.now() - 1000 * 60 * 18).toISOString(),
  },
  {
    id: 'u4',
    username: 'Sara Iyer',
    avatarUrl: getAvatarUrl('Sara Iyer'),
    role: 'viewer',
    isOnline: false,
    isSpeaking: false,
    joinedAt: new Date(Date.now() - 1000 * 60 * 5).toISOString(),
  },
];

export const MOCK_ROOM: Room = {
  id: 'room_9f21',
  name: "Friday Night Watch Party",
  inviteCode: 'WATCH24',
  createdAt: new Date().toISOString(),
  hostId: 'u1',
  participants: MOCK_USERS,
  video: {
    videoId: 'dQw4w9WgXcQ',
    title: 'Sample Synced Video Stream',
    thumbnailUrl: 'https://i.ytimg.com/vi/dQw4w9WgXcQ/hqdefault.jpg',
    isPlaying: false,
    currentTime: 0,
    duration: 212,
    lastUpdatedBy: 'u1',
  },
  connectionStatus: 'connected',
  latencyMs: 38,
};

export const MOCK_MESSAGES: ChatMessage[] = [
  {
    id: 'm1',
    userId: 'u2',
    username: 'Priya Nair',
    avatarUrl: getAvatarUrl('Priya Nair'),
    content: 'okay everyone ready? starting in 10 seconds 🍿',
    timestamp: new Date(Date.now() - 1000 * 60 * 4).toISOString(),
  },
  {
    id: 'm2',
    userId: 'u3',
    username: 'Rohan Mehta',
    avatarUrl: getAvatarUrl('Rohan Mehta'),
    content: 'letsgooo 🔥',
    timestamp: new Date(Date.now() - 1000 * 60 * 3).toISOString(),
  },
];

export const MOCK_ACTIVITY: ActivityEvent[] = [
  { id: 'a1', type: 'user_joined', message: 'Aarav Sharma created the room', timestamp: new Date(Date.now() - 1000 * 60 * 42).toISOString() },
  { id: 'a2', type: 'user_joined', message: 'Priya Nair joined as Moderator', timestamp: new Date(Date.now() - 1000 * 60 * 30).toISOString() },
  { id: 'a3', type: 'user_joined', message: 'Rohan Mehta joined the room', timestamp: new Date(Date.now() - 1000 * 60 * 18).toISOString() },
  { id: 'a4', type: 'role_changed', message: 'Priya Nair was promoted to Moderator', timestamp: new Date(Date.now() - 1000 * 60 * 15).toISOString() },
];
