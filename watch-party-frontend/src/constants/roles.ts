import type { RoleType } from '../types/user';

export const ROLE_LABELS: Record<RoleType, string> = {
  host: 'Host',
  moderator: 'Moderator',
  participant: 'Participant',
  viewer: 'Viewer',
};

export const ROLE_COLORS: Record<RoleType, { text: string; bg: string; border: string; glow: string }> = {
  host: {
    text: 'text-role-host',
    bg: 'bg-role-host/10',
    border: 'border-role-host/40',
    glow: 'shadow-[0_0_20px_rgba(255,184,0,0.35)]',
  },
  moderator: {
    text: 'text-role-moderator',
    bg: 'bg-role-moderator/10',
    border: 'border-role-moderator/40',
    glow: 'shadow-[0_0_20px_rgba(139,92,246,0.35)]',
  },
  participant: {
    text: 'text-role-participant',
    bg: 'bg-role-participant/10',
    border: 'border-role-participant/40',
    glow: 'shadow-[0_0_20px_rgba(59,130,246,0.35)]',
  },
  viewer: {
    text: 'text-role-viewer',
    bg: 'bg-role-viewer/10',
    border: 'border-role-viewer/40',
    glow: 'shadow-none',
  },
};

export const ROLES_WITH_PLAYBACK_CONTROL: RoleType[] = ['host', 'moderator'];
export const ROLES_WITH_MANAGEMENT_CONTROL: RoleType[] = ['host'];

export const PERMISSION_DENIED_MESSAGE = 'Only Host and Moderator can control playback.';
