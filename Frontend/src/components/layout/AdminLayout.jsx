import React from 'react';
import { Outlet } from 'react-router-dom';
import { motion } from 'framer-motion';
import Sidebar from './Sidebar';
import Navbar from './Navbar';
import { useSidebarStore } from '@/store';

export default function AdminLayout() {
  const collapsed = useSidebarStore((s) => s.collapsed);

  return (
    <div className="flex min-h-screen bg-dark">
      <Sidebar />
      <motion.main
        animate={{ marginLeft: collapsed ? 72 : 250 }}
        transition={{ duration: 0.3, ease: 'easeInOut' }}
        className="flex-1 min-h-screen lg:ml-0"
        style={{ marginLeft: 0 }}
      >
        <Navbar />
        <div className="p-4 lg:p-6">
          <Outlet />
        </div>
      </motion.main>
    </div>
  );
}
