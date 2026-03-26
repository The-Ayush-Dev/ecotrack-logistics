import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { User, Bell, Globe, Palette, Shield, Save, Camera } from 'lucide-react';
import { Card, Button, Input, Badge } from '@/components/ui';
import { useThemeStore, useAuthStore } from '@/store';

const container = { hidden: {}, show: { transition: { staggerChildren: 0.08 } } };
const item = { hidden: { opacity: 0, y: 15 }, show: { opacity: 1, y: 0 } };

export default function SettingsPage() {
  const { language, setLanguage, darkMode, toggleDarkMode } = useThemeStore();
  const { user, role } = useAuthStore();
  const [saved, setSaved] = useState(false);
  const [profile, setProfile] = useState({
    name: user?.name || 'Admin User',
    email: user?.email || 'admin@ecotrack.com',
    phone: '+91 98765 43210',
    company: 'EcoTrack Logistics Pvt. Ltd.',
  });

  const handleSave = () => {
    setSaved(true);
    setTimeout(() => setSaved(false), 2000);
  };

  const languages = [
    { code: 'en', label: 'English', flag: '🇬🇧' },
    { code: 'hi', label: 'हिंदी', flag: '🇮🇳' },
    { code: 'mr', label: 'मराठी', flag: '🇮🇳' },
  ];

  return (
    <motion.div variants={container} initial="hidden" animate="show" className="space-y-6 max-w-4xl">
      <motion.div variants={item}>
        <h1 className="text-2xl font-bold">Settings</h1>
        <p className="text-text-secondary text-sm mt-1">Manage your account and preferences</p>
      </motion.div>

      {/* Profile Section */}
      <motion.div variants={item}>
        <Card>
          <div className="flex items-center gap-2 mb-6">
            <User className="h-5 w-5 text-primary" />
            <h2 className="font-semibold">Profile Information</h2>
          </div>

          <div className="flex flex-col sm:flex-row gap-6 mb-6">
            <div className="flex flex-col items-center gap-3">
              <div className="relative">
                <div className="w-20 h-20 rounded-2xl bg-gradient-to-br from-primary to-secondary flex items-center justify-center text-3xl">
                  {role === 'admin' ? '🖥️' : '🧑‍✈️'}
                </div>
                <button className="absolute -bottom-1 -right-1 w-7 h-7 rounded-lg bg-primary flex items-center justify-center cursor-pointer">
                  <Camera className="h-3 w-3 text-white" />
                </button>
              </div>
              <Badge variant="default" className="capitalize">{role}</Badge>
            </div>

            <div className="flex-1 grid sm:grid-cols-2 gap-4">
              <Input label="Full Name" value={profile.name} onChange={(e) => setProfile({ ...profile, name: e.target.value })} />
              <Input label="Email" type="email" value={profile.email} onChange={(e) => setProfile({ ...profile, email: e.target.value })} />
              <Input label="Phone" value={profile.phone} onChange={(e) => setProfile({ ...profile, phone: e.target.value })} />
              <Input label="Company" value={profile.company} onChange={(e) => setProfile({ ...profile, company: e.target.value })} />
            </div>
          </div>
        </Card>
      </motion.div>

      {/* App Preferences */}
      <motion.div variants={item}>
        <Card>
          <div className="flex items-center gap-2 mb-6">
            <Palette className="h-5 w-5 text-secondary" />
            <h2 className="font-semibold">App Preferences</h2>
          </div>

          <div className="space-y-5">
            {/* Dark Mode */}
            <div className="flex items-center justify-between py-2">
              <div>
                <p className="text-sm font-medium">Dark Mode</p>
                <p className="text-xs text-text-secondary">Toggle between dark and light theme</p>
              </div>
              <button
                onClick={toggleDarkMode}
                className={`relative w-12 h-6 rounded-full transition-colors cursor-pointer ${darkMode ? 'bg-primary' : 'bg-dark-lighter'}`}
              >
                <span className={`absolute top-0.5 w-5 h-5 rounded-full bg-white transition-transform ${darkMode ? 'left-6' : 'left-0.5'}`} />
              </button>
            </div>

            {/* Notifications */}
            <div className="flex items-center justify-between py-2">
              <div>
                <p className="text-sm font-medium">Push Notifications</p>
                <p className="text-xs text-text-secondary">Receive alerts for trips and fleet updates</p>
              </div>
              <button className="relative w-12 h-6 rounded-full bg-primary transition-colors cursor-pointer">
                <span className="absolute top-0.5 left-6 w-5 h-5 rounded-full bg-white" />
              </button>
            </div>

            {/* Auto Insights */}
            <div className="flex items-center justify-between py-2">
              <div>
                <p className="text-sm font-medium">Smart Insights</p>
                <p className="text-xs text-text-secondary">Show AI-powered driving recommendations</p>
              </div>
              <button className="relative w-12 h-6 rounded-full bg-primary transition-colors cursor-pointer">
                <span className="absolute top-0.5 left-6 w-5 h-5 rounded-full bg-white" />
              </button>
            </div>
          </div>
        </Card>
      </motion.div>

      {/* Language */}
      <motion.div variants={item}>
        <Card>
          <div className="flex items-center gap-2 mb-6">
            <Globe className="h-5 w-5 text-accent" />
            <h2 className="font-semibold">Language</h2>
          </div>
          <div className="grid grid-cols-3 gap-3">
            {languages.map((lang) => (
              <button
                key={lang.code}
                onClick={() => setLanguage(lang.code)}
                className={`flex items-center gap-3 p-4 rounded-xl transition-all cursor-pointer ${
                  language === lang.code
                    ? 'bg-primary/15 text-primary border border-primary/30'
                    : 'glass hover:bg-dark-lighter/50 text-text-secondary'
                }`}
              >
                <span className="text-xl">{lang.flag}</span>
                <span className="text-sm font-medium">{lang.label}</span>
              </button>
            ))}
          </div>
        </Card>
      </motion.div>

      {/* Save */}
      <motion.div variants={item} className="flex justify-end gap-3">
        <Button variant="secondary">Cancel</Button>
        <Button onClick={handleSave} className="min-w-32">
          {saved ? (
            <span className="flex items-center gap-2">✓ Saved!</span>
          ) : (
            <span className="flex items-center gap-2"><Save className="h-4 w-4" /> Save Changes</span>
          )}
        </Button>
      </motion.div>
    </motion.div>
  );
}
