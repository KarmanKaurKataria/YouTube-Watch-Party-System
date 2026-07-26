import type { IconType } from 'react-icons';
import {
  HiOutlineSquares2X2,
  HiOutlineUserGroup,
  HiOutlineShieldCheck,
  HiOutlineChatBubbleLeftRight,
  HiOutlineClock,
  HiOutlineCog6Tooth,
  HiOutlineCubeTransparent,
} from 'react-icons/hi2';

export interface SidebarItem {
  label: string;
  icon: IconType;
  path: string;
}

export const SIDEBAR_ITEMS: SidebarItem[] = [
  { label: 'Dashboard', icon: HiOutlineSquares2X2, path: '/room' },
  { label: 'Participants', icon: HiOutlineUserGroup, path: '/room/participants' },
  { label: 'Roles', icon: HiOutlineShieldCheck, path: '/room/roles' },
  { label: 'Chat', icon: HiOutlineChatBubbleLeftRight, path: '/room/chat' },
  { label: 'Activity', icon: HiOutlineClock, path: '/room/activity' },
  { label: 'Settings', icon: HiOutlineCog6Tooth, path: '/room/settings' },
  { label: 'Architecture', icon: HiOutlineCubeTransparent, path: '/room/architecture' },
];
