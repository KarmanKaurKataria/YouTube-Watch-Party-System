import { create } from 'zustand';
import type { ChatMessage } from '../types/chat';
import { MOCK_MESSAGES } from '../services/mockData';

interface ChatState {
  messages: ChatMessage[];
  unreadCount: number;
  isTyping: string[];
  addMessage: (message: Omit<ChatMessage, 'id' | 'timestamp'>) => void;
  markAllRead: () => void;
  setTyping: (username: string, typing: boolean) => void;
}

export const useChatStore = create<ChatState>((set) => ({
  messages: MOCK_MESSAGES,
  unreadCount: 0,
  isTyping: [],

  addMessage: (message) =>
    set((state) => ({
      messages: [...state.messages, { ...message, id: crypto.randomUUID(), timestamp: new Date().toISOString() }],
      unreadCount: state.unreadCount + 1,
    })),

  markAllRead: () => set({ unreadCount: 0 }),

  setTyping: (username, typing) =>
    set((state) => ({
      isTyping: typing ? [...new Set([...state.isTyping, username])] : state.isTyping.filter((u) => u !== username),
    })),
}));
