import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Search, Filter, ChevronDown, ChevronUp, MapPin, Calendar, Truck, Fuel, Wind } from 'lucide-react';
import { Card, Badge, Button, Input, Skeleton } from '@/components/ui';
import api from '@/lib/api';

const container = { hidden: {}, show: { transition: { staggerChildren: 0.05 } } };
const item = { hidden: { opacity: 0, y: 15 }, show: { opacity: 1, y: 0 } };

export default function TripManagement() {
  const [search, setSearch] = useState('');
  const [sortField, setSortField] = useState('date');
  const [sortDir, setSortDir] = useState('desc');
  const [statusFilter, setStatusFilter] = useState('all');
  const [expandedRow, setExpandedRow] = useState(null);
  const [trips, setTrips] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    api.get('/trips')
      .then(res => {
        // Map backend properties to match frontend assumptions if needed
        const formatted = res.data.map(t => ({
          ...t,
          id: t.tripId || t._id,
          driver: t.driver?.name || 'Unknown'
        }));
        setTrips(formatted);
      })
      .catch(console.error)
      .finally(() => setLoading(false));
  }, []);

  const filtered = trips
    .filter((t) => {
      if (statusFilter !== 'all' && t.status !== statusFilter) return false;
      if (search && !`${t.id} ${t.driver} ${t.from} ${t.to}`.toLowerCase().includes(search.toLowerCase())) return false;
      return true;
    })
    .sort((a, b) => {
      const dir = sortDir === 'asc' ? 1 : -1;
      if (sortField === 'distance') return (a.distance - b.distance) * dir;
      if (sortField === 'fuel') return (a.fuel - b.fuel) * dir;
      if (sortField === 'date') return (new Date(a.date) - new Date(b.date)) * dir;
      return 0;
    });

  const toggleSort = (field) => {
    if (sortField === field) setSortDir((d) => (d === 'asc' ? 'desc' : 'asc'));
    else { setSortField(field); setSortDir('desc'); }
  };

  const SortIcon = ({ field }) => {
    if (sortField !== field) return <ChevronDown className="h-3 w-3 opacity-30" />;
    return sortDir === 'asc' ? <ChevronUp className="h-3 w-3 text-primary" /> : <ChevronDown className="h-3 w-3 text-primary" />;
  };

  return (
    <motion.div variants={container} initial="hidden" animate="show" className="space-y-6">
      <motion.div variants={item}>
        <h1 className="text-2xl font-bold">Trip Management</h1>
        <p className="text-text-secondary text-sm mt-1">View, filter, and manage all fleet trips</p>
      </motion.div>

      {/* Filters */}
      <motion.div variants={item} className="flex flex-col sm:flex-row gap-3">
        <div className="flex-1">
          <Input icon={Search} placeholder="Search trips, drivers, routes..." value={search} onChange={(e) => setSearch(e.target.value)} />
        </div>
        <div className="flex gap-2">
          {['all', 'completed', 'in_progress', 'cancelled'].map((s) => (
            <Button
              key={s}
              variant={statusFilter === s ? 'primary' : 'secondary'}
              size="sm"
              onClick={() => setStatusFilter(s)}
            >
              {s === 'all' ? 'All' : s === 'in_progress' ? 'Active' : s.charAt(0).toUpperCase() + s.slice(1)}
            </Button>
          ))}
        </div>
      </motion.div>

      {/* Table */}
      <motion.div variants={item}>
        <Card className="p-0 overflow-hidden">
          <div className="overflow-x-auto">
            <table className="w-full text-sm">
              <thead>
                <tr className="border-b border-dark-border/30 bg-dark-lighter/20">
                  <th className="text-left py-3 px-4 text-text-secondary font-medium">Trip ID</th>
                  <th className="text-left py-3 px-4 text-text-secondary font-medium">Driver</th>
                  <th className="text-left py-3 px-4 text-text-secondary font-medium hidden sm:table-cell">Route</th>
                  <th className="text-left py-3 px-4 text-text-secondary font-medium cursor-pointer select-none" onClick={() => toggleSort('distance')}>
                    <span className="flex items-center gap-1">Distance <SortIcon field="distance" /></span>
                  </th>
                  <th className="text-left py-3 px-4 text-text-secondary font-medium cursor-pointer select-none hidden md:table-cell" onClick={() => toggleSort('fuel')}>
                    <span className="flex items-center gap-1">Fuel <SortIcon field="fuel" /></span>
                  </th>
                  <th className="text-left py-3 px-4 text-text-secondary font-medium cursor-pointer select-none hidden lg:table-cell" onClick={() => toggleSort('date')}>
                    <span className="flex items-center gap-1">Date <SortIcon field="date" /></span>
                  </th>
                  <th className="text-left py-3 px-4 text-text-secondary font-medium">Status</th>
                  <th className="py-3 px-4"></th>
                </tr>
              </thead>
              <tbody>
                {loading ? (
                  <tr>
                    <td colSpan={8} className="py-8"><Skeleton className="h-10 w-full mb-2" /><Skeleton className="h-10 w-full mb-2" /></td>
                  </tr>
                ) : filtered.map((trip) => (
                  <React.Fragment key={trip.id}>
                    <tr
                      className="border-b border-dark-border/10 hover:bg-dark-lighter/20 transition-colors cursor-pointer"
                      onClick={() => setExpandedRow(expandedRow === trip.id ? null : trip.id)}
                    >
                      <td className="py-3 px-4 font-medium text-primary">{trip.id}</td>
                      <td className="py-3 px-4">{trip.driver}</td>
                      <td className="py-3 px-4 text-text-secondary hidden sm:table-cell">{trip.from} → {trip.to}</td>
                      <td className="py-3 px-4">{trip.distance} km</td>
                      <td className="py-3 px-4 hidden md:table-cell">{trip.fuel} L</td>
                      <td className="py-3 px-4 hidden lg:table-cell">{trip.date}</td>
                      <td className="py-3 px-4">
                        <Badge variant={trip.status === 'completed' ? 'success' : trip.status === 'in_progress' ? 'info' : 'danger'}>
                          {trip.status === 'in_progress' ? 'Active' : trip.status}
                        </Badge>
                      </td>
                      <td className="py-3 px-4">
                        <motion.div animate={{ rotate: expandedRow === trip.id ? 180 : 0 }}>
                          <ChevronDown className="h-4 w-4 text-text-secondary" />
                        </motion.div>
                      </td>
                    </tr>

                    {/* Expanded Row */}
                    <AnimatePresence>
                      {expandedRow === trip.id && (
                        <tr>
                          <td colSpan={8}>
                            <motion.div
                              initial={{ height: 0, opacity: 0 }}
                              animate={{ height: 'auto', opacity: 1 }}
                              exit={{ height: 0, opacity: 0 }}
                              className="overflow-hidden"
                            >
                              <div className="glass rounded-xl p-5 m-2 grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
                                <div className="flex items-center gap-3">
                                  <div className="p-2 rounded-lg bg-primary/15">
                                    <MapPin className="h-4 w-4 text-primary" />
                                  </div>
                                  <div>
                                    <p className="text-xs text-text-secondary">Route</p>
                                    <p className="text-sm font-medium">{trip.route}</p>
                                  </div>
                                </div>
                                <div className="flex items-center gap-3">
                                  <div className="p-2 rounded-lg bg-secondary/15">
                                    <Fuel className="h-4 w-4 text-secondary" />
                                  </div>
                                  <div>
                                    <p className="text-xs text-text-secondary">Cost</p>
                                    <p className="text-sm font-medium">₹{trip.cost.toLocaleString()}</p>
                                  </div>
                                </div>
                                <div className="flex items-center gap-3">
                                  <div className="p-2 rounded-lg bg-accent/15">
                                    <Wind className="h-4 w-4 text-accent" />
                                  </div>
                                  <div>
                                    <p className="text-xs text-text-secondary">CO₂ Emission</p>
                                    <p className="text-sm font-medium">{trip.co2} kg</p>
                                  </div>
                                </div>
                                <div className="flex items-center gap-3">
                                  <div className="p-2 rounded-lg bg-warning/15">
                                    <Calendar className="h-4 w-4 text-warning" />
                                  </div>
                                  <div>
                                    <p className="text-xs text-text-secondary">Duration</p>
                                    <p className="text-sm font-medium">{trip.duration}</p>
                                  </div>
                                </div>
                              </div>
                            </motion.div>
                          </td>
                        </tr>
                      )}
                    </AnimatePresence>
                  </React.Fragment>
                ))}
              </tbody>
            </table>
          </div>
          {filtered.length === 0 && (
            <div className="text-center py-12">
              <p className="text-text-secondary">No trips found matching your filters.</p>
            </div>
          )}
        </Card>
      </motion.div>
    </motion.div>
  );
}
