import React from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Search, Bell, Moon, Sun, Menu, User } from 'lucide-react';
import { useThemeStore, useAuthStore, useSidebarStore, useNotificationStore } from '@/store';
import { cn, getGreeting } from '@/lib/utils';

export default function Navbar() {
  const { darkMode, toggleDarkMode } = useThemeStore();
  const { user, role } = useAuthStore();
  const { setMobileOpen } = useSidebarStore();
  const { notifications, panelOpen, togglePanel, markRead, markAllRead } = useNotificationStore();
  const unreadCount = notifications.filter(n => !n.read).length;

  const typeColors = {
    info: 'bg-secondary/20 text-secondary',
    success: 'bg-success/20 text-success',
    warning: 'bg-warning/20 text-warning',
    danger: 'bg-danger/20 text-danger',
  };

  return (
    <header className="sticky top-0 z-30 glass border-b border-dark-border/30">
      <div className="flex items-center justify-between h-16 px-4 lg:px-6">
        {/* Left Side */}
        <div className="flex items-center gap-4">
          <button
            onClick={() => setMobileOpen(true)}
            className="lg:hidden p-2 rounded-xl hover:bg-dark-lighter transition-colors cursor-pointer"
          >
            <Menu className="h-5 w-5" />
          </button>
          <div className="hidden md:block">
            <p className="text-sm text-text-secondary">{getGreeting()},</p>
            <h2 className="text-lg font-semibold">{user?.name || 'Admin'}</h2>
          </div>
        </div>

        {/* Search */}
        <div className="hidden md:flex items-center flex-1 max-w-md mx-8">
          <div className="relative w-full">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-text-secondary" />
            <input
              type="text"
              placeholder="Search trips, drivers, routes..."
              className="w-full pl-10 pr-4 py-2.5 glass rounded-xl text-sm text-text-primary placeholder:text-text-secondary/50 focus:outline-none focus:ring-2 focus:ring-primary/30 transition-all"
            />
          </div>
        </div>

        {/* Right Side */}
        <div className="flex items-center gap-2">
          {/* Dark Mode Toggle */}
          <button
            onClick={toggleDarkMode}
            className="p-2.5 rounded-xl hover:bg-dark-lighter transition-all cursor-pointer"
          >
            {darkMode ? <Sun className="h-5 w-5 text-warning" /> : <Moon className="h-5 w-5 text-text-secondary" />}
          </button>

          {/* Notifications */}
          <div className="relative">
            <button
              onClick={togglePanel}
              className="relative p-2.5 rounded-xl hover:bg-dark-lighter transition-all cursor-pointer"
            >
              <Bell className="h-5 w-5 text-text-secondary" />
              {unreadCount > 0 && (
                <motion.span
                  initial={{ scale: 0 }}
                  animate={{ scale: 1 }}
                  className="absolute -top-0.5 -right-0.5 h-5 w-5 bg-danger rounded-full flex items-center justify-center text-[10px] font-bold text-white"
                >
                  {unreadCount}
                </motion.span>
              )}
            </button>

            {/* Notification Panel */}
            <AnimatePresence>
              {panelOpen && (
                <motion.div
                  initial={{ opacity: 0, y: 10, scale: 0.95 }}
                  animate={{ opacity: 1, y: 0, scale: 1 }}
                  exit={{ opacity: 0, y: 10, scale: 0.95 }}
                  className="absolute right-0 top-12 w-80 glass-card rounded-2xl p-0 overflow-hidden shadow-2xl"
                >
                  <div className="flex items-center justify-between p-4 border-b border-dark-border/30">
                    <h3 className="font-semibold">Notifications</h3>
                    <button
                      onClick={markAllRead}
                      className="text-xs text-primary hover:text-primary-light transition-colors cursor-pointer"
                    >
                      Mark all read
                    </button>
                  </div>
                  <div className="max-h-80 overflow-y-auto">
                    {notifications.map((n) => (
                      <div
                        key={n.id}
                        onClick={() => markRead(n.id)}
                        className={cn(
                          'flex items-start gap-3 p-4 border-b border-dark-border/10 hover:bg-dark-lighter/30 transition-colors cursor-pointer',
                          !n.read && 'bg-primary/5'
                        )}
                      >
                        <span className={cn('mt-0.5 px-2 py-1 rounded-lg text-xs', typeColors[n.type])}>
                          {n.type === 'success' ? '✓' : n.type === 'warning' ? '!' : n.type === 'danger' ? '✕' : 'ℹ'}
                        </span>
                        <div className="flex-1 min-w-0">
                          <p className={cn('text-sm font-medium', !n.read ? 'text-text-primary' : 'text-text-secondary')}>{n.title}</p>
                          <p className="text-xs text-text-secondary mt-0.5">{n.message}</p>
                          <p className="text-xs text-text-secondary/60 mt-1">{n.time}</p>
                        </div>
                        {!n.read && <span className="w-2 h-2 mt-2 rounded-full bg-primary shrink-0" />}
                      </div>
                    ))}
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </div>

          {/* Profile Avatar */}
          <div className="flex items-center gap-3 ml-2 pl-2 border-l border-dark-border/30">
            <div className="w-9 h-9 rounded-xl bg-gradient-to-br from-primary to-secondary flex items-center justify-center">
              <User className="h-4 w-4 text-white" />
            </div>
            <div className="hidden lg:block">
              <p className="text-sm font-medium">{user?.name || 'Admin'}</p>
              <p className="text-xs text-text-secondary capitalize">{role || 'admin'}</p>
            </div>
          </div>
        </div>
      </div>
    </header>
  );
}
