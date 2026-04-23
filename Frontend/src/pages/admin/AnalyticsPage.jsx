import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import {
  LineChart, Line, BarChart, Bar, AreaChart, Area, PieChart, Pie, Cell,
  XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Legend
} from 'recharts';
import { TrendingUp, TrendingDown, Fuel, Wind, Route, Truck } from 'lucide-react';
import { Card, StatCard, Skeleton, Badge } from '@/components/ui';
import { fuelTrendData, tripsPerDay, emissionsData, dashboardStats, simulateApiCall } from '@/data/mockData';

const container = { hidden: {}, show: { transition: { staggerChildren: 0.08 } } };
const item = { hidden: { opacity: 0, y: 20 }, show: { opacity: 1, y: 0 } };

const pieData = [
  { name: 'Highway', value: 45, color: '#10b981' },
  { name: 'City', value: 30, color: '#06b6d4' },
  { name: 'Rural', value: 15, color: '#8b5cf6' },
  { name: 'Express', value: 10, color: '#f59e0b' },
];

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

export default function AnalyticsPage() {
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    simulateApiCall(null, 800).then(() => setLoading(false));
  }, []);

  return (
    <motion.div variants={container} initial="hidden" animate="show" className="space-y-6">
      <motion.div variants={item} className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold">Analytics</h1>
          <p className="text-text-secondary text-sm mt-1">Detailed fleet performance analysis</p>
        </div>
        <Badge variant="success">
          <span className="w-2 h-2 rounded-full bg-success mr-1.5 animate-pulse" />
          Real-time
        </Badge>
      </motion.div>

      {/* Quick Stats */}
      <motion.div variants={item} className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        <StatCard title="Avg Fuel/Trip" value="18.2L" change={-8.5} icon={Fuel} color="primary" loading={loading} />
        <StatCard title="Total Distance" value="78.4K km" change={12.3} icon={Route} color="secondary" loading={loading} />
        <StatCard title="Fleet Efficiency" value="92%" change={4.2} icon={TrendingUp} color="accent" loading={loading} />
        <StatCard title="Active Fleet" value="24" change={2.1} icon={Truck} color="warning" loading={loading} />
      </motion.div>

      {/* Charts */}
      <div className="grid lg:grid-cols-2 gap-6">
        <motion.div variants={item}>
          <Card>
            <h3 className="font-semibold mb-1">Fuel Efficiency Trend</h3>
            <p className="text-xs text-text-secondary mb-6">Monthly consumption vs savings</p>
            {loading ? <Skeleton className="h-64" /> : (
              <ResponsiveContainer width="100%" height={280}>
                <AreaChart data={fuelTrendData}>
                  <defs>
                    <linearGradient id="fuelGrad" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="5%" stopColor="#10b981" stopOpacity={0.3} />
                      <stop offset="95%" stopColor="#10b981" stopOpacity={0} />
                    </linearGradient>
                    <linearGradient id="savedGrad" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="5%" stopColor="#06b6d4" stopOpacity={0.3} />
                      <stop offset="95%" stopColor="#06b6d4" stopOpacity={0} />
                    </linearGradient>
                  </defs>
                  <CartesianGrid strokeDasharray="3 3" stroke="rgba(71,85,105,0.2)" />
                  <XAxis dataKey="month" stroke="#94a3b8" fontSize={12} tickLine={false} />
                  <YAxis stroke="#94a3b8" fontSize={12} tickLine={false} axisLine={false} />
                  <Tooltip content={<CustomTooltip />} />
                  <Area type="monotone" dataKey="consumption" stroke="#10b981" fill="url(#fuelGrad)" strokeWidth={2} name="Consumption" />
                  <Area type="monotone" dataKey="saved" stroke="#06b6d4" fill="url(#savedGrad)" strokeWidth={2} name="Saved" />
                </AreaChart>
              </ResponsiveContainer>
            )}
          </Card>
        </motion.div>

        <motion.div variants={item}>
          <Card>
            <h3 className="font-semibold mb-1">Route Distribution</h3>
            <p className="text-xs text-text-secondary mb-6">Trip types by road category</p>
            {loading ? <Skeleton className="h-64" /> : (
              <ResponsiveContainer width="100%" height={280}>
                <PieChart>
                  <Pie data={pieData} cx="50%" cy="50%" innerRadius={70} outerRadius={110} dataKey="value" stroke="none">
                    {pieData.map((entry) => (
                      <Cell key={entry.name} fill={entry.color} />
                    ))}
                  </Pie>
                  <Tooltip content={<CustomTooltip />} />
                  <Legend
                    formatter={(value) => <span className="text-xs text-text-secondary">{value}</span>}
                    iconType="circle"
                    iconSize={8}
                  />
                </PieChart>
              </ResponsiveContainer>
            )}
          </Card>
        </motion.div>
      </div>

      {/* Emissions */}
      <motion.div variants={item}>
        <Card>
          <h3 className="font-semibold mb-1">Emissions vs Target</h3>
          <p className="text-xs text-text-secondary mb-6">Monthly CO₂ emissions compared to sustainability targets</p>
          {loading ? <Skeleton className="h-72" /> : (
            <ResponsiveContainer width="100%" height={300}>
              <BarChart data={emissionsData}>
                <CartesianGrid strokeDasharray="3 3" stroke="rgba(71,85,105,0.2)" />
                <XAxis dataKey="month" stroke="#94a3b8" fontSize={12} tickLine={false} />
                <YAxis stroke="#94a3b8" fontSize={12} tickLine={false} axisLine={false} />
                <Tooltip content={<CustomTooltip />} />
                <Bar dataKey="emissions" fill="#10b981" radius={[6, 6, 0, 0]} name="Actual (kg)" />
                <Bar dataKey="target" fill="#8b5cf630" stroke="#8b5cf6" strokeWidth={1} radius={[6, 6, 0, 0]} name="Target (kg)" />
              </BarChart>
            </ResponsiveContainer>
          )}
        </Card>
      </motion.div>
    </motion.div>
  );
}
