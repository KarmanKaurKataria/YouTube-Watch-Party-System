export type RoleType = 'host' | 'moderator' | 'participant' | 'viewer';

export interface User {
  id: string;
  username: string;
  avatarUrl: string;
  role: RoleType;
  isOnline: boolean;
  isSpeaking: boolean;
  joinedAt: string;
}
