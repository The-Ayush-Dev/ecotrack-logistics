import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import {
  LineChart, Line, BarChart, Bar, AreaChart, Area,
  XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer
} from 'recharts';
import { Truck, Fuel, Wind, Users, TrendingUp, ArrowUpRight, Sparkles, Leaf } from 'lucide-react';
import { Card, StatCard, Badge, Skeleton } from '@/components/ui';
import { fuelTrendData, tripsPerDay, emissionsData } from '@/data/mockData';
import { formatNumber } from '@/lib/utils';
import api from '@/lib/api';

const container = { hidden: {}, show: { transition: { staggerChildren: 0.08 } } };
const item = { hidden: { opacity: 0, y: 20 }, show: { opacity: 1, y: 0, transition: { duration: 0.5 } } };

// Custom chart tooltip
function CustomTooltip({ active, payload, label }) {
  if (!active || !payload?.length) return null;
  return (
    <div className="glass-card rounded-xl px-4 py-3 shadow-xl border border-dark-border/30">
      <p className="text-sm font-medium text-text-primary mb-1">{label}</p>
      {payload.map((p, i) => (
        <p key={i} className="text-xs" style={{ color: p.color }}>
          {p.name}: {p.value.toLocaleString()}
        </p>
      ))}
    </div>
  );
}

export default function AdminDashboard() {
  const [loading, setLoading] = useState(true);
  const [stats, setStats] = useState(null);
  const [insights, setInsights] = useState([]);
  const [trips, setTrips] = useState([]);

  useEffect(() => {
    const fetchData = async () => {
      try {
        const [statsRes, insightsRes, tripsRes] = await Promise.all([
          api.get('/analytics/stats').catch(() => ({ data: null })),
          api.get('/analytics/insights').catch(() => ({ data: [] })),
          api.get('/trips').catch(() => ({ data: [] }))
        ]);
        
        setStats(statsRes.data);
        setInsights(insightsRes.data || []);
        setTrips(tripsRes.data || []);
      } catch (error) {
        console.error("Error fetching admin data:", error);
      } finally {
        setLoading(false);
      }
    };
    fetchData();
  }, []);

  return (
    <motion.div variants={container} initial="hidden" animate="show" className="space-y-6">
      {/* Header */}
      <motion.div variants={item} className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold">Dashboard Overview</h1>
          <p className="text-text-secondary text-sm mt-1">Real-time fleet performance metrics</p>
        </div>
        <div className="flex items-center gap-2">
          <Badge variant="success">
            <span className="w-2 h-2 rounded-full bg-success mr-1.5 animate-pulse" />
            Live
          </Badge>
          <span className="text-xs text-text-secondary">Updated just now</span>
        </div>
      </motion.div>

      {/* Smart Insights */}
      <motion.div variants={item} className="glass-card rounded-2xl p-4 border-l-4 border-primary">
        <div className="flex items-center gap-3 mb-3">
          <div className="p-2 rounded-lg bg-primary/15">
            <Sparkles className="h-4 w-4 text-primary" />
          </div>
          <h3 className="font-semibold text-sm">Smart Insights</h3>
        </div>
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-3">
          {insights.map((insight) => (
            <div key={insight.id} className="flex items-start gap-2 text-sm">
              <span className="text-base shrink-0">{insight.icon}</span>
              <span className="text-text-secondary text-xs">{insight.text}</span>
            </div>
          ))}
        </div>
      </motion.div>

      {/* Stats Grid */}
      <motion.div variants={item} className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        <StatCard
          title="Total Trips"
          value={loading || !stats ? '—' : formatNumber(stats.totalTrips)}
          change={12.5}
          icon={Truck}
          color="primary"
          loading={loading}
        />
        <StatCard
          title="Fuel Saved"
          value={loading || !stats ? '—' : `${formatNumber(stats.fuelSaved)}L`}
          change={8.2}
          icon={Fuel}
          color="secondary"
          loading={loading}
        />
        <StatCard
          title="CO₂ Reduced"
          value={loading || !stats ? '—' : `${formatNumber(stats.co2Reduced)}kg`}
          change={15.3}
          icon={Wind}
          color="accent"
          loading={loading}
        />
        <StatCard
          title="Active Drivers"
          value={loading || !stats ? '—' : (stats.activeDrivers ? stats.activeDrivers.toString() : '0')}
          change={4.1}
          icon={Users}
          color="warning"
          loading={loading}
        />
      </motion.div>

      {/* Charts Row */}
      <div className="grid lg:grid-cols-2 gap-6">
        {/* Fuel Consumption Trend */}
        <motion.div variants={item}>
          <Card>
            <div className="flex items-center justify-between mb-6">
              <div>
                <h3 className="font-semibold">Fuel Consumption Trend</h3>
                <p className="text-xs text-text-secondary mt-1">Consumption vs savings over time</p>
              </div>
              <div className="flex items-center gap-1 text-success text-sm font-medium">
                <TrendingUp className="h-4 w-4" />
                <span>-15.2%</span>
              </div>
            </div>
            {loading ? (
              <Skeleton className="h-64 w-full" />
            ) : (
              <ResponsiveContainer width="100%" height={260}>
                <LineChart data={fuelTrendData}>
                  <CartesianGrid strokeDasharray="3 3" stroke="rgba(71,85,105,0.2)" />
                  <XAxis dataKey="month" stroke="#94a3b8" fontSize={12} tickLine={false} />
                  <YAxis stroke="#94a3b8" fontSize={12} tickLine={false} axisLine={false} />
                  <Tooltip content={<CustomTooltip />} />
                  <Line type="monotone" dataKey="consumption" stroke="#10b981" strokeWidth={3} dot={{ fill: '#10b981', r: 4 }} name="Consumption (L)" />
                  <Line type="monotone" dataKey="saved" stroke="#06b6d4" strokeWidth={3} dot={{ fill: '#06b6d4', r: 4 }} name="Saved (L)" />
                </LineChart>
              </ResponsiveContainer>
            )}
          </Card>
        </motion.div>

        {/* Trips Per Day */}
        <motion.div variants={item}>
          <Card>
            <div className="flex items-center justify-between mb-6">
              <div>
                <h3 className="font-semibold">Trips Per Day</h3>
                <p className="text-xs text-text-secondary mt-1">Weekly trip distribution</p>
              </div>
              <Badge variant="info">This Week</Badge>
            </div>
            {loading ? (
              <Skeleton className="h-64 w-full" />
            ) : (
              <ResponsiveContainer width="100%" height={260}>
                <BarChart data={tripsPerDay}>
                  <CartesianGrid strokeDasharray="3 3" stroke="rgba(71,85,105,0.2)" />
                  <XAxis dataKey="day" stroke="#94a3b8" fontSize={12} tickLine={false} />
                  <YAxis stroke="#94a3b8" fontSize={12} tickLine={false} axisLine={false} />
                  <Tooltip content={<CustomTooltip />} />
                  <Bar dataKey="trips" fill="#10b981" radius={[6, 6, 0, 0]} name="Trips" />
                </BarChart>
              </ResponsiveContainer>
            )}
          </Card>
        </motion.div>
      </div>

      {/* Emissions Chart - Full Width */}
      <motion.div variants={item}>
        <Card>
          <div className="flex items-center justify-between mb-6">
            <div>
              <h3 className="font-semibold">Emissions Overview</h3>
              <p className="text-xs text-text-secondary mt-1">Actual emissions vs sustainability target</p>
            </div>
            <div className="flex items-center gap-4">
              <span className="flex items-center gap-1.5 text-xs text-text-secondary">
                <span className="w-3 h-0.5 bg-primary rounded-full" /> Actual
              </span>
              <span className="flex items-center gap-1.5 text-xs text-text-secondary">
                <span className="w-3 h-0.5 bg-accent rounded-full" /> Target
              </span>
            </div>
          </div>
          {loading ? (
            <Skeleton className="h-64 w-full" />
          ) : (
            <ResponsiveContainer width="100%" height={280}>
              <AreaChart data={emissionsData}>
                <defs>
                  <linearGradient id="emissionsGradient" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#10b981" stopOpacity={0.3} />
                    <stop offset="95%" stopColor="#10b981" stopOpacity={0} />
                  </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 3" stroke="rgba(71,85,105,0.2)" />
                <XAxis dataKey="month" stroke="#94a3b8" fontSize={12} tickLine={false} />
                <YAxis stroke="#94a3b8" fontSize={12} tickLine={false} axisLine={false} />
                <Tooltip content={<CustomTooltip />} />
                <Area type="monotone" dataKey="emissions" stroke="#10b981" strokeWidth={3} fill="url(#emissionsGradient)" name="Emissions (kg)" />
                <Line type="monotone" dataKey="target" stroke="#8b5cf6" strokeWidth={2} strokeDasharray="5 5" name="Target (kg)" />
              </AreaChart>
            </ResponsiveContainer>
          )}
        </Card>
      </motion.div>

      {/* Recent Trips Table */}
      <motion.div variants={item}>
        <Card>
          <div className="flex items-center justify-between mb-6">
            <div>
              <h3 className="font-semibold">Recent Trips</h3>
              <p className="text-xs text-text-secondary mt-1">Latest trip records</p>
            </div>
            <Badge variant="default">{trips.length} trips</Badge>
          </div>
          <div className="overflow-x-auto">
            <table className="w-full text-sm">
              <thead>
                <tr className="border-b border-dark-border/30">
                  <th className="text-left py-3 px-4 text-text-secondary font-medium">Trip ID</th>
                  <th className="text-left py-3 px-4 text-text-secondary font-medium">Driver</th>
                  <th className="text-left py-3 px-4 text-text-secondary font-medium hidden sm:table-cell">Route</th>
                  <th className="text-left py-3 px-4 text-text-secondary font-medium hidden md:table-cell">Distance</th>
                  <th className="text-left py-3 px-4 text-text-secondary font-medium hidden lg:table-cell">Fuel</th>
                  <th className="text-left py-3 px-4 text-text-secondary font-medium">Status</th>
                </tr>
              </thead>
              <tbody>
                {trips.slice(0, 6).map((trip, i) => (
                  <motion.tr
                    key={trip.id}
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    transition={{ delay: i * 0.05 }}
                    className="border-b border-dark-border/10 hover:bg-dark-lighter/20 transition-colors"
                  >
                    <td className="py-3 px-4 font-medium text-primary">{trip.id}</td>
                    <td className="py-3 px-4">{trip.driver}</td>
                    <td className="py-3 px-4 text-text-secondary hidden sm:table-cell">{trip.from} → {trip.to}</td>
                    <td className="py-3 px-4 hidden md:table-cell">{trip.distance} km</td>
                    <td className="py-3 px-4 hidden lg:table-cell">{trip.fuel} L</td>
                    <td className="py-3 px-4">
                      <Badge variant={trip.status === 'completed' ? 'success' : trip.status === 'in_progress' ? 'info' : 'danger'}>
                        {trip.status === 'in_progress' ? 'On Trip' : trip.status}
                      </Badge>
                    </td>
                  </motion.tr>
                ))}
              </tbody>
            </table>
          </div>
        </Card>
      </motion.div>
    </motion.div>
  );
}
