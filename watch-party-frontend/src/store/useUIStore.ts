import { create } from 'zustand';
import { persist } from 'zustand/middleware';

interface UIState {
  isSidebarOpen: boolean;
  animationsEnabled: boolean;
  notificationsEnabled: boolean;
  videoQuality: 'auto' | '1080p' | '720p' | '480p';
  activeModal: 'createRoom' | 'joinRoom' | 'roleManagement' | 'shortcuts' | null;
  toggleSidebar: () => void;
  setAnimationsEnabled: (enabled: boolean) => void;
  setNotificationsEnabled: (enabled: boolean) => void;
  setVideoQuality: (quality: UIState['videoQuality']) => void;
  openModal: (modal: UIState['activeModal']) => void;
  closeModal: () => void;
}

export const useUIStore = create<UIState>()(
  persist(
    (set) => ({
      isSidebarOpen: true,
      animationsEnabled: true,
      notificationsEnabled: true,
      videoQuality: 'auto',
      activeModal: null,
      toggleSidebar: () => set((state) => ({ isSidebarOpen: !state.isSidebarOpen })),
      setAnimationsEnabled: (animationsEnabled) => set({ animationsEnabled }),
      setNotificationsEnabled: (notificationsEnabled) => set({ notificationsEnabled }),
      setVideoQuality: (videoQuality) => set({ videoQuality }),
      openModal: (activeModal) => set({ activeModal }),
      closeModal: () => set({ activeModal: null }),
    }),
    { name: 'watchparty-ui', partialize: (state) => ({ animationsEnabled: state.animationsEnabled, notificationsEnabled: state.notificationsEnabled, videoQuality: state.videoQuality }) }
  )
);
