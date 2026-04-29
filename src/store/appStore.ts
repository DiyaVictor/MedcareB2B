import { create } from 'zustand';
import type { Notification, ViewMode } from '../types';
import { MOCK_NOTIFICATIONS } from '../data/mockData';

interface AppState {
  notifications: Notification[];
  unreadCount: number;
  sidebarOpen: boolean;
  patientViewMode: ViewMode;
  searchQuery: string;
  markNotificationRead: (id: string) => void;
  markAllRead: () => void;
  addNotification: (n: Omit<Notification, 'id' | 'timestamp' | 'read'>) => void;
  toggleSidebar: () => void;
  setSidebarOpen: (open: boolean) => void;
  setPatientViewMode: (mode: ViewMode) => void;
  setSearchQuery: (q: string) => void;
}

export const useAppStore = create<AppState>((set) => ({
  notifications: MOCK_NOTIFICATIONS,
  unreadCount: MOCK_NOTIFICATIONS.filter((n) => !n.read).length,
  sidebarOpen: true,
  patientViewMode: 'grid',
  searchQuery: '',

  markNotificationRead: (id) =>
    set((state) => {
      const notifications = state.notifications.map((n) =>
        n.id === id ? { ...n, read: true } : n
      );
      return { notifications, unreadCount: notifications.filter((n) => !n.read).length };
    }),

  markAllRead: () =>
    set((state) => ({
      notifications: state.notifications.map((n) => ({ ...n, read: true })),
      unreadCount: 0,
    })),

  addNotification: (n) => {
    const newNotification: Notification = {
      ...n,
      id: `N${Date.now()}`,
      timestamp: new Date().toISOString(),
      read: false,
    };
    set((state) => ({
      notifications: [newNotification, ...state.notifications],
      unreadCount: state.unreadCount + 1,
    }));
  },

  toggleSidebar: () => set((state) => ({ sidebarOpen: !state.sidebarOpen })),
  setSidebarOpen: (open) => set({ sidebarOpen: open }),
  setPatientViewMode: (mode) => set({ patientViewMode: mode }),
  setSearchQuery: (q) => set({ searchQuery: q }),
}));
