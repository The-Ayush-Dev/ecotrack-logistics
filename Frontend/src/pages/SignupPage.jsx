import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Leaf, Mail, Lock, User, Phone, Eye, EyeOff, ArrowRight } from 'lucide-react';
import { useAuthStore } from '@/store';
import { Button, Input } from '@/components/ui';

export default function SignupPage() {
  const [form, setForm] = useState({ name: '', email: '', phone: '', password: '' });
  const [showPassword, setShowPassword] = useState(false);
  const [role, setRole] = useState('admin');
  const [loading, setLoading] = useState(false);
  const login = useAuthStore((s) => s.login);
  const navigate = useNavigate();

  const update = (field) => (e) => setForm((p) => ({ ...p, [field]: e.target.value }));

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    await new Promise((r) => setTimeout(r, 1200));
    login({ name: form.name, email: form.email }, role);
    setLoading(false);
    navigate(role === 'admin' ? '/admin' : '/driver');
  };

  return (
    <div className="min-h-screen bg-dark flex">
      {/* Left - Form */}
      <div className="flex-1 flex items-center justify-center p-6">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="w-full max-w-md"
        >
          <div className="flex items-center gap-2 mb-8">
            <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-primary to-secondary flex items-center justify-center">
              <Leaf className="h-5 w-5 text-white" />
            </div>
            <span className="text-2xl font-bold gradient-text">EcoTrack</span>
          </div>

          <h1 className="text-3xl font-bold mb-2">Create Account</h1>
          <p className="text-text-secondary mb-8">Start your journey towards sustainable logistics</p>

          {/* Role Selection */}
          <div className="flex gap-3 mb-8">
            {['admin', 'driver'].map((r) => (
              <button
                key={r}
                onClick={() => setRole(r)}
                className={`flex-1 py-3 rounded-xl text-sm font-semibold transition-all cursor-pointer ${
                  role === r
                    ? 'bg-primary/15 text-primary border border-primary/30'
                    : 'glass text-text-secondary hover:text-text-primary'
                }`}
              >
                {r === 'admin' ? '🖥️ Admin' : '🚛 Driver'}
              </button>
            ))}
          </div>

          <form onSubmit={handleSubmit} className="space-y-5">
            <Input icon={User} label="Full Name" placeholder="Enter your name" value={form.name} onChange={update('name')} required />
            <Input icon={Mail} label="Email" type="email" placeholder="you@ecotrack.com" value={form.email} onChange={update('email')} required />
            <Input icon={Phone} label="Phone Number" type="tel" placeholder="+91 98765 43210" value={form.phone} onChange={update('phone')} required />
            <div className="relative">
              <Input icon={Lock} label="Password" type={showPassword ? 'text' : 'password'} placeholder="Create a strong password" value={form.password} onChange={update('password')} required />
              <button type="button" onClick={() => setShowPassword(!showPassword)} className="absolute right-3 top-[38px] p-1 text-text-secondary hover:text-text-primary cursor-pointer">
                {showPassword ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
              </button>
            </div>

            <label className="flex items-start gap-2 cursor-pointer">
              <input type="checkbox" className="w-4 h-4 mt-0.5 rounded accent-primary" required />
              <span className="text-sm text-text-secondary">
                I agree to the <a href="#" className="text-primary">Terms of Service</a> and <a href="#" className="text-primary">Privacy Policy</a>
              </span>
            </label>

            <Button type="submit" size="lg" className="w-full group" disabled={loading}>
              {loading ? (
                <span className="flex items-center gap-2">
                  <span className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                  Creating account...
                </span>
              ) : (
                <>
                  Create Account
                  <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
                </>
              )}
            </Button>
          </form>

          <p className="text-center text-sm text-text-secondary mt-8">
            Already have an account?{' '}
            <Link to="/login" className="text-primary hover:text-primary-light font-medium">Sign in</Link>
          </p>
        </motion.div>
      </div>

      {/* Right - Branding */}
      <div className="hidden lg:flex lg:w-1/2 relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-bl from-primary/20 via-dark to-secondary/20" />
        <div className="absolute top-1/3 right-1/4 w-80 h-80 bg-primary/15 rounded-full blur-[100px]" />
        <div className="absolute bottom-1/4 left-1/3 w-60 h-60 bg-accent/15 rounded-full blur-[100px]" />
        <div className="absolute inset-0 opacity-[0.03]" style={{
          backgroundImage: 'linear-gradient(rgba(255,255,255,0.1) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.1) 1px, transparent 1px)',
          backgroundSize: '40px 40px'
        }} />

        <div className="relative z-10 flex flex-col justify-center px-16">
          <motion.div initial={{ opacity: 0, x: 30 }} animate={{ opacity: 1, x: 0 }} transition={{ duration: 0.8 }}>
            <h2 className="text-4xl font-bold leading-tight mb-4">
              Join the <span className="gradient-text">green revolution</span> in logistics
            </h2>
            <p className="text-text-secondary text-lg leading-relaxed max-w-md mb-10">
              Start optimizing routes, reducing emissions, and making every mile count for the planet.
            </p>

            <div className="space-y-4">
              {[
                '📊 Real-time fleet analytics & insights',
                '🗺️ AI-powered route optimization',
                '🌱 Carbon footprint tracking',
                '🏆 Gamified driver training modules',
              ].map((item, i) => (
                <motion.div
                  key={i}
                  initial={{ opacity: 0, x: 20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: 0.3 + i * 0.15 }}
                  className="flex items-center gap-3 text-text-secondary"
                >
                  <span className="text-lg">{item}</span>
                </motion.div>
              ))}
            </div>
          </motion.div>
        </div>
      </div>
    </div>
  );
}
