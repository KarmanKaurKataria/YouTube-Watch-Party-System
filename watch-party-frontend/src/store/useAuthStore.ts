import { create } from 'zustand';
import { persist } from 'zustand/middleware';

interface AuthState {
  userId: string;
  username: string;
  setUsername: (username: string) => void;
}

export const useAuthStore = create<AuthState>()(
  persist(
    (set) => ({
      userId: crypto.randomUUID(),
      username: '',
      setUsername: (username) => set({ username }),
    }),
    { name: 'watchparty-auth' }
  )
);
