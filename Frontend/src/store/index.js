import { create } from 'zustand';

export const useThemeStore = create((set) => ({
  darkMode: true,
  language: 'en',
  toggleDarkMode: () => set((state) => ({ darkMode: !state.darkMode })),
  setLanguage: (lang) => set({ language: lang }),
}));

export const useAuthStore = create((set) => ({
  user: JSON.parse(localStorage.getItem('user')) || null,
  token: localStorage.getItem('token') || null,
  role: localStorage.getItem('role') || null, // 'driver' | 'admin'
  isAuthenticated: !!localStorage.getItem('token'),
  login: (user, token, role) => {
    localStorage.setItem('user', JSON.stringify(user));
    localStorage.setItem('token', token);
    localStorage.setItem('role', role);
    set({ user, token, role, isAuthenticated: true });
  },
  logout: () => {
    localStorage.removeItem('user');
    localStorage.removeItem('token');
    localStorage.removeItem('role');
    set({ user: null, token: null, role: null, isAuthenticated: false });
  },
  setRole: (role) => set({ role }),
}));

export const useSidebarStore = create((set) => ({
  collapsed: false,
  mobileOpen: false,
  toggle: () => set((state) => ({ collapsed: !state.collapsed })),
  setMobileOpen: (open) => set({ mobileOpen: open }),
}));

export const useNotificationStore = create((set) => ({
  notifications: [
    { id: 1, title: 'New driver registered', message: 'Rajesh Kumar has joined the fleet', time: '2 min ago', read: false, type: 'info' },
    { id: 2, title: 'Route optimized', message: 'Route #45 saved 15% fuel', time: '15 min ago', read: false, type: 'success' },
    { id: 3, title: 'Maintenance alert', message: 'Vehicle MH-12-AB-1234 due for service', time: '1 hr ago', read: true, type: 'warning' },
    { id: 4, title: 'Trip completed', message: 'Trip #892 completed successfully', time: '2 hrs ago', read: true, type: 'success' },
    { id: 5, title: 'Fuel anomaly detected', message: 'Unusual fuel consumption on Route #23', time: '3 hrs ago', read: false, type: 'danger' },
  ],
  panelOpen: false,
  togglePanel: () => set((state) => ({ panelOpen: !state.panelOpen })),
  markRead: (id) => set((state) => ({
    notifications: state.notifications.map(n => n.id === id ? { ...n, read: true } : n),
  })),
  markAllRead: () => set((state) => ({
    notifications: state.notifications.map(n => ({ ...n, read: true })),
  })),
}));
