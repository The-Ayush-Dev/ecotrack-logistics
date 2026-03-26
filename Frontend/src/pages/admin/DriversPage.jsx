import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Search, Phone, Star, MapPin, TrendingUp, Fuel } from 'lucide-react';
import { Card, Badge, Input } from '@/components/ui';
import { drivers } from '@/data/mockData';

const container = { hidden: {}, show: { transition: { staggerChildren: 0.05 } } };
const item = { hidden: { opacity: 0, y: 15 }, show: { opacity: 1, y: 0 } };

export default function DriversPage() {
  const [search, setSearch] = useState('');
  const [statusFilter, setStatusFilter] = useState('all');

  const filtered = drivers.filter((d) => {
    if (statusFilter !== 'all' && d.status !== statusFilter) return false;
    if (search && !`${d.name} ${d.vehicle} ${d.phone}`.toLowerCase().includes(search.toLowerCase())) return false;
    return true;
  });

  const statusColors = {
    active: 'success',
    on_trip: 'info',
    offline: 'warning',
  };

  return (
    <motion.div variants={container} initial="hidden" animate="show" className="space-y-6">
      <motion.div variants={item}>
        <h1 className="text-2xl font-bold">Drivers</h1>
        <p className="text-text-secondary text-sm mt-1">Manage and monitor all fleet drivers</p>
      </motion.div>

      {/* Filters */}
      <motion.div variants={item} className="flex flex-col sm:flex-row gap-3">
        <div className="flex-1">
          <Input icon={Search} placeholder="Search by name, vehicle, phone..." value={search} onChange={(e) => setSearch(e.target.value)} />
        </div>
        <div className="flex gap-2 flex-wrap">
          {['all', 'active', 'on_trip', 'offline'].map((s) => (
            <button
              key={s}
              onClick={() => setStatusFilter(s)}
              className={`px-4 py-2 rounded-xl text-sm font-medium transition-all cursor-pointer ${
                statusFilter === s ? 'bg-primary/15 text-primary border border-primary/30' : 'glass text-text-secondary hover:text-text-primary'
              }`}
            >
              {s === 'all' ? 'All' : s === 'on_trip' ? 'On Trip' : s.charAt(0).toUpperCase() + s.slice(1)}
            </button>
          ))}
        </div>
      </motion.div>

      {/* Driver Cards Grid */}
      <motion.div variants={item} className="grid sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4">
        {filtered.map((driver, i) => (
          <motion.div
            key={driver.id}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: i * 0.05 }}
            whileHover={{ y: -4 }}
            className="glass-card rounded-2xl p-5 transition-all group"
          >
            <div className="flex items-start justify-between mb-4">
              <div className="flex items-center gap-3">
                <div className="text-3xl">{driver.avatar}</div>
                <div>
                  <h3 className="font-semibold text-sm">{driver.name}</h3>
                  <p className="text-xs text-text-secondary">{driver.vehicle}</p>
                </div>
              </div>
              <Badge variant={statusColors[driver.status]}>
                {driver.status === 'on_trip' ? 'On Trip' : driver.status}
              </Badge>
            </div>

            <div className="grid grid-cols-3 gap-2 mb-4">
              <div className="text-center">
                <p className="text-lg font-bold text-primary">{driver.trips}</p>
                <p className="text-[10px] text-text-secondary">Trips</p>
              </div>
              <div className="text-center">
                <p className="text-lg font-bold text-secondary">{driver.fuelSaved}L</p>
                <p className="text-[10px] text-text-secondary">Fuel Saved</p>
              </div>
              <div className="text-center">
                <p className="text-lg font-bold text-accent">{driver.co2Reduced}kg</p>
                <p className="text-[10px] text-text-secondary">CO₂ Cut</p>
              </div>
            </div>

            <div className="flex items-center justify-between pt-3 border-t border-dark-border/20">
              <div className="flex items-center gap-1">
                <Star className="h-3.5 w-3.5 text-warning fill-warning" />
                <span className="text-sm font-medium">{driver.rating}</span>
              </div>
              <div className="flex items-center gap-1 text-text-secondary">
                <Phone className="h-3 w-3" />
                <span className="text-xs">{driver.phone}</span>
              </div>
            </div>
          </motion.div>
        ))}
      </motion.div>

      {filtered.length === 0 && (
        <div className="text-center py-16">
          <p className="text-text-secondary">No drivers found.</p>
        </div>
      )}
    </motion.div>
  );
}
