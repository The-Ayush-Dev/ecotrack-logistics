import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Leaf, Mail, Lock, Eye, EyeOff, ArrowRight } from 'lucide-react';
import { useAuthStore } from '@/store';
import { Button, Input } from '@/components/ui';
import api from '@/lib/api';

export default function LoginPage() {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [role, setRole] = useState('admin');
  const [loading, setLoading] = useState(false);
  const login = useAuthStore((s) => s.login);
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    try {
      const { data } = await api.post('/auth/login', { email, password });
      login({ name: data.name, email: data.email, _id: data._id }, data.token, data.role);
      navigate(data.role === 'admin' ? '/admin' : '/driver');
    } catch (err) {
      console.error('Login failed:', err);
      alert(err.response?.data?.message || 'Login failed. Please check your credentials.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-dark flex">
      {/* Left - Branding Panel */}
      <div className="hidden lg:flex lg:w-1/2 relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-br from-primary/20 via-dark to-secondary/20" />
        <div className="absolute top-1/3 left-1/4 w-80 h-80 bg-primary/15 rounded-full blur-[100px]" />
        <div className="absolute bottom-1/4 right-1/3 w-60 h-60 bg-secondary/15 rounded-full blur-[100px]" />
        <div className="absolute inset-0 opacity-[0.03]" style={{
          backgroundImage: 'linear-gradient(rgba(255,255,255,0.1) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.1) 1px, transparent 1px)',
          backgroundSize: '40px 40px'
        }} />

        <div className="relative z-10 flex flex-col justify-center px-16">
          <motion.div initial={{ opacity: 0, x: -30 }} animate={{ opacity: 1, x: 0 }} transition={{ duration: 0.8 }}>
            <div className="flex items-center gap-3 mb-8">
              <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-primary to-secondary flex items-center justify-center">
                <Leaf className="h-6 w-6 text-white" />
              </div>
              <span className="text-3xl font-bold gradient-text">EcoTrack</span>
            </div>
            <h2 className="text-4xl font-bold leading-tight mb-4">
              Welcome back to a <span className="gradient-text">greener</span> future
            </h2>
            <p className="text-text-secondary text-lg leading-relaxed max-w-md">
              Manage your fleet, track emissions, and drive sustainability—all from one powerful dashboard.
            </p>

            <div className="mt-12 flex items-center gap-6">
              <div className="glass-card rounded-xl px-5 py-3">
                <p className="text-2xl font-bold text-primary">24K+</p>
                <p className="text-xs text-text-secondary">Fuel Saved (L)</p>
              </div>
              <div className="glass-card rounded-xl px-5 py-3">
                <p className="text-2xl font-bold text-secondary">9.4K</p>
                <p className="text-xs text-text-secondary">CO₂ Reduced (kg)</p>
              </div>
              <div className="glass-card rounded-xl px-5 py-3">
                <p className="text-2xl font-bold text-accent">340+</p>
                <p className="text-xs text-text-secondary">Active Drivers</p>
              </div>
            </div>
          </motion.div>
        </div>
      </div>

      {/* Right - Login Form */}
      <div className="flex-1 flex items-center justify-center p-6">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="w-full max-w-md"
        >
          {/* Mobile Logo */}
          <div className="lg:hidden flex items-center gap-2 mb-10">
            <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-primary to-secondary flex items-center justify-center">
              <Leaf className="h-5 w-5 text-white" />
            </div>
            <span className="text-2xl font-bold gradient-text">EcoTrack</span>
          </div>

          <h1 className="text-3xl font-bold mb-2">Sign In</h1>
          <p className="text-text-secondary mb-8">Enter your credentials to access the dashboard</p>

          {/* Role Selection */}
          <div className="flex gap-3 mb-8">
            {['admin', 'driver'].map((r) => (
              <button
                key={r}
                onClick={() => setRole(r)}
                className={`flex-1 py-3 rounded-xl text-sm font-semibold transition-all cursor-pointer ${role === r
                    ? 'bg-primary/15 text-primary border border-primary/30'
                    : 'glass text-text-secondary hover:text-text-primary'
                  }`}
              >
                {r === 'admin' ? '🖥️ Admin' : '🚛 Driver'}
              </button>
            ))}
          </div>

          <form onSubmit={handleSubmit} className="space-y-5">
            <Input
              icon={Mail}
              label="Email Address"
              type="email"
              placeholder="you@ecotrack.com"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
            />

            <div className="relative">
              <Input
                icon={Lock}
                label="Password"
                type={showPassword ? 'text' : 'password'}
                placeholder="Enter your password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                required
              />
              <button
                type="button"
                onClick={() => setShowPassword(!showPassword)}
                className="absolute right-3 top-[38px] p-1 text-text-secondary hover:text-text-primary cursor-pointer"
              >
                {showPassword ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
              </button>
            </div>

            <div className="flex items-center justify-between">
              <label className="flex items-center gap-2 cursor-pointer">
                <input type="checkbox" className="w-4 h-4 rounded accent-primary" />
                <span className="text-sm text-text-secondary">Remember me</span>
              </label>
              <a href="#" className="text-sm text-primary hover:text-primary-light">Forgot password?</a>
            </div>

            <Button
              type="submit"
              size="lg"
              className="w-full group"
              disabled={loading}
            >
              {loading ? (
                <span className="flex items-center gap-2">
                  <span className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                  Signing in...
                </span>
              ) : (
                <>
                  Sign In as {role === 'admin' ? 'Admin' : 'Driver'}
                  <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
                </>
              )}
            </Button>
          </form>

          <p className="text-center text-sm text-text-secondary mt-8">
            Don't have an account?{' '}
            <Link to="/signup" className="text-primary hover:text-primary-light font-medium">
              Create account
            </Link>
          </p>
        </motion.div>
      </div>
    </div>
  );
}
