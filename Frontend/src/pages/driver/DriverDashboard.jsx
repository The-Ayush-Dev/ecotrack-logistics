import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  Navigation, Fuel, Wind, Clock, MapPin, Play, Square,
  ChevronRight, Star, Leaf, TrendingUp, Route, Gauge
} from 'lucide-react';
import { Button, Card, Badge, ProgressBar } from '@/components/ui';
import { trips, insights, simulateApiCall } from '@/data/mockData';
import { useAuthStore } from '@/store';
import LiveMap from '@/components/ui/LiveMap';
import { useTripTracker } from '@/hooks/useTripTracker';

const container = { hidden: {}, show: { transition: { staggerChildren: 0.1 } } };
const item = { hidden: { opacity: 0, y: 20 }, show: { opacity: 1, y: 0 } };

export default function DriverDashboard() {
  const { user } = useAuthStore();
  const [tripActive, setTripActive] = useState(false);
  const [loading, setLoading] = useState(true);
  const [vehicle, setVehicle] = useState(15); // Default to Car (15 km/l)

  const {
    currentPosition,
    routeCoordinates,
    distance,
    speed,
    fuel,
    co2,
    ecoScore,
    duration,
    error,
    resetTrip
  } = useTripTracker({ active: tripActive, vehicleMileage: vehicle });

  useEffect(() => {
    simulateApiCall(null, 800).then(() => setLoading(false));
  }, []);

  const formatTime = (seconds) => {
    const m = Math.floor(seconds / 60);
    const s = seconds % 60;
    return `${m.toString().padStart(2, '0')}:${s.toString().padStart(2, '0')}`;
  };

  const driverTrips = trips.filter(t => t.driverId === 1).slice(0, 4);

  return (
    <div className="min-h-screen bg-dark pb-24">
      {/* Header */}
      <div className="glass border-b border-dark-border/30 px-4 py-4">
        <div className="max-w-lg mx-auto flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-full bg-gradient-to-br from-primary to-secondary flex items-center justify-center text-lg">
              🧑‍✈️
            </div>
            <div>
              <p className="text-sm text-text-secondary">Welcome back,</p>
              <h2 className="font-semibold">{user?.name || 'Driver'}</h2>
            </div>
          </div>
          <div className="flex items-center gap-2">
            <Badge variant="success">
              <span className="w-2 h-2 rounded-full bg-success mr-1 animate-pulse" />
              Online
            </Badge>
          </div>
        </div>
      </div>

      <div className="max-w-lg mx-auto px-4 py-4">
        <motion.div variants={container} initial="hidden" animate="show" className="space-y-4">
          {/* Location Error Warning */}
          {error && (
            <motion.div variants={item}>
              <div className="glass-card rounded-xl p-3 border-l-4 border-danger flex items-center gap-3">
                <Square className="h-5 w-5 text-danger" />
                <p className="text-sm text-text-secondary">{error}</p>
              </div>
            </motion.div>
          )}

          {/* Live Map */}
          <motion.div variants={item}>
            <div className="glass-card rounded-2xl overflow-hidden relative h-64 border border-dark-border/30">
              <LiveMap
                currentPosition={currentPosition}
                routeCoordinates={routeCoordinates}
                isTracking={tripActive}
              />
            </div>
          </motion.div>
          {/* Trip Control */}
          <motion.div variants={item}>
            <Card className="text-center">
              <AnimatePresence mode="wait">
                {!tripActive ? (
                  <motion.div key="start" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}>
                    <p className="text-sm text-text-secondary mb-3">Select Vehicle & Start Trip</p>

                    <div className="flex bg-dark-lighter/50 rounded-xl p-1 mb-4">
                      <button onClick={() => setVehicle(40)} className={`flex-1 py-2 text-sm rounded-lg transition-colors ${vehicle === 40 ? 'bg-primary text-dark font-medium shadow-md shadow-primary/20' : 'text-text-secondary hover:text-white'}`}>Bike</button>
                      <button onClick={() => setVehicle(15)} className={`flex-1 py-2 text-sm rounded-lg transition-colors ${vehicle === 15 ? 'bg-primary text-dark font-medium shadow-md shadow-primary/20' : 'text-text-secondary hover:text-white'}`}>Car</button>
                      <button onClick={() => setVehicle(5)} className={`flex-1 py-2 text-sm rounded-lg transition-colors ${vehicle === 5 ? 'bg-primary text-dark font-medium shadow-md shadow-primary/20' : 'text-text-secondary hover:text-white'}`}>Truck</button>
                    </div>

                    <Button
                      size="xl"
                      className="w-full glow-green text-lg"
                      onClick={() => {
                        setTripActive(true);
                      }}
                    >
                      <Play className="h-5 w-5" />
                      Start Trip
                    </Button>
                  </motion.div>
                ) : (
                  <motion.div key="active" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} className="space-y-4">
                    <div className="flex items-center justify-between px-2">
                      <div className="flex items-center gap-2 text-success">
                        <span className="w-2 h-2 rounded-full bg-success animate-pulse" />
                        <span className="text-sm font-medium">GPS Tracking Active</span>
                      </div>
                      <div className="flex items-center gap-2 font-mono text-xl">
                        <span className="text-primary font-bold">{speed}</span>
                        <span className="text-xs text-text-secondary">km/h</span>
                      </div>
                    </div>

                    <div className="grid grid-cols-2 gap-3">
                      <div className="glass rounded-xl p-3 text-center border border-dark-border/20 shadow-inner">
                        <Route className="h-4 w-4 text-primary mx-auto mb-1" />
                        <p className="text-2xl font-bold tracking-tight">{distance}</p>
                        <p className="text-xs text-text-secondary uppercase tracking-wider">km</p>
                      </div>
                      <div className="glass rounded-xl p-3 text-center border border-dark-border/20 shadow-inner">
                        <Clock className="h-4 w-4 text-secondary mx-auto mb-1" />
                        <p className="text-2xl font-bold tracking-tight">{formatTime(duration)}</p>
                        <p className="text-xs text-text-secondary uppercase tracking-wider">time</p>
                      </div>
                      <div className="glass rounded-xl p-3 text-center border border-dark-border/20 shadow-inner">
                        <Fuel className="h-4 w-4 text-warning mx-auto mb-1" />
                        <p className="text-2xl font-bold tracking-tight">{fuel}</p>
                        <p className="text-xs text-text-secondary uppercase tracking-wider">liters</p>
                      </div>
                      <div className="glass rounded-xl p-3 text-center border border-dark-border/20 shadow-inner">
                        <Wind className="h-4 w-4 text-accent mx-auto mb-1" />
                        <p className="text-2xl font-bold tracking-tight">{co2}</p>
                        <p className="text-xs text-text-secondary uppercase tracking-wider">kg CO₂</p>
                      </div>
                    </div>

                    <Button
                      variant="danger"
                      size="lg"
                      className="w-full mt-2"
                      onClick={() => setTripActive(false)}
                    >
                      <Square className="h-4 w-4" />
                      End Trip
                    </Button>
                  </motion.div>
                )}
              </AnimatePresence>
            </Card>
          </motion.div>

          {/* Quick Stats */}
          <motion.div variants={item} className="grid grid-cols-3 gap-3">
            <div className="glass-card rounded-xl p-4 text-center">
              <Gauge className="h-5 w-5 text-primary mx-auto mb-2" />
              <p className="text-lg font-bold">156</p>
              <p className="text-xs text-text-secondary">Total Trips</p>
            </div>
            <div className="glass-card rounded-xl p-4 text-center">
              <Fuel className="h-5 w-5 text-secondary mx-auto mb-2" />
              <p className="text-lg font-bold">234L</p>
              <p className="text-xs text-text-secondary">Fuel Saved</p>
            </div>
            <div className="glass-card rounded-xl p-4 text-center">
              <Star className="h-5 w-5 text-warning mx-auto mb-2" />
              <p className="text-lg font-bold">4.8</p>
              <p className="text-xs text-text-secondary">Rating</p>
            </div>
          </motion.div>

          {/* Eco Insight */}
          <motion.div variants={item}>
            <div className="glass-card rounded-2xl p-4 border-l-4 border-success">
              <div className="flex items-center gap-2 mb-2">
                <Leaf className="h-4 w-4 text-success" />
                <span className="text-sm font-semibold text-success">Eco Insight</span>
              </div>
              <p className="text-sm text-text-secondary">
                You saved <span className="text-primary font-semibold">12% more fuel</span> this week.
                Keep using optimal routes to maintain this trend! 🌱
              </p>
            </div>
          </motion.div>

          {/* Eco Score */}
          <motion.div variants={item}>
            <Card className="border border-primary/20 shadow-[0_0_15px_rgba(16,185,129,0.1)]">
              <div className="flex items-center justify-between mb-3">
                <div className="flex items-center gap-2">
                  <h3 className="font-semibold text-sm">Live Eco Score</h3>
                  {ecoScore < 90 && <span className="text-[10px] bg-danger/20 text-danger px-2 py-0.5 rounded-full">Speed/Braking Penalty</span>}
                </div>
                <span className={`text-3xl font-bold ${ecoScore > 80 ? 'text-primary' : ecoScore > 50 ? 'text-warning' : 'text-danger'} drop-shadow-md`}>
                  {ecoScore}
                </span>
              </div>
              <ProgressBar value={Math.max(0, ecoScore)} color={ecoScore > 80 ? 'primary' : ecoScore > 50 ? 'warning' : 'danger'} size="md" />
              <p className="text-xs text-text-secondary mt-3 flex items-center justify-between">
                <span>Calculated dynamically</span>
                <span className="flex items-center">
                  <TrendingUp className="inline h-3 w-3 text-success mr-1" /> Target &gt; 80
                </span>
              </p>
            </Card>
          </motion.div>

          {/* Recent Trips */}
          <motion.div variants={item}>
            <div className="flex items-center justify-between mb-3">
              <h3 className="font-semibold">Recent Trips</h3>
              <button className="text-xs text-primary hover:text-primary-light cursor-pointer">View All</button>
            </div>
            <div className="space-y-3">
              {driverTrips.map((trip) => (
                <div key={trip.id} className="glass-card rounded-xl p-4 flex items-center justify-between">
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 rounded-xl bg-primary/15 flex items-center justify-center">
                      <Navigation className="h-4 w-4 text-primary" />
                    </div>
                    <div>
                      <p className="text-sm font-medium">{trip.from} → {trip.to}</p>
                      <p className="text-xs text-text-secondary">{trip.distance} km · {trip.fuel}L · {trip.date}</p>
                    </div>
                  </div>
                  <ChevronRight className="h-4 w-4 text-text-secondary" />
                </div>
              ))}
            </div>
          </motion.div>
        </motion.div>
      </div>
    </div >
  );
}
