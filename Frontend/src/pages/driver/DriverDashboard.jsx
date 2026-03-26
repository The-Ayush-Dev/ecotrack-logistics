import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  Navigation, Fuel, Wind, Clock, MapPin, Play, Square,
  ChevronRight, Star, Leaf, TrendingUp, Route, Gauge
} from 'lucide-react';
import { Button, Card, Badge, ProgressBar } from '@/components/ui';
import { trips, insights, simulateApiCall } from '@/data/mockData';
import { useAuthStore } from '@/store';

const container = { hidden: {}, show: { transition: { staggerChildren: 0.1 } } };
const item = { hidden: { opacity: 0, y: 20 }, show: { opacity: 1, y: 0 } };

export default function DriverDashboard() {
  const { user } = useAuthStore();
  const [tripActive, setTripActive] = useState(false);
  const [tripData, setTripData] = useState({ distance: 0, fuel: 0, co2: 0, time: 0 });
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    simulateApiCall(null, 800).then(() => setLoading(false));
  }, []);

  // Simulate trip data
  useEffect(() => {
    if (!tripActive) return;
    const interval = setInterval(() => {
      setTripData((prev) => ({
        distance: +(prev.distance + 0.3 + Math.random() * 0.2).toFixed(1),
        fuel: +(prev.fuel + 0.02 + Math.random() * 0.01).toFixed(2),
        co2: +(prev.co2 + 0.05 + Math.random() * 0.03).toFixed(2),
        time: prev.time + 1,
      }));
    }, 1000);
    return () => clearInterval(interval);
  }, [tripActive]);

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
          {/* Map Placeholder */}
          <motion.div variants={item}>
            <div className="glass-card rounded-2xl overflow-hidden relative h-48">
              <div className="absolute inset-0 bg-gradient-to-br from-dark-card to-dark flex items-center justify-center">
                <div className="text-center">
                  <div className="w-16 h-16 rounded-full bg-primary/15 flex items-center justify-center mx-auto mb-3">
                    <MapPin className="h-7 w-7 text-primary" />
                  </div>
                  <p className="text-sm text-text-secondary">Live Map View</p>
                  <p className="text-xs text-text-secondary/60 mt-1">GPS tracking active</p>
                </div>
              </div>
              {/* Simulated road grid */}
              <div className="absolute inset-0 opacity-[0.05]" style={{
                backgroundImage: 'linear-gradient(rgba(255,255,255,0.3) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.3) 1px, transparent 1px)',
                backgroundSize: '30px 30px'
              }} />
            </div>
          </motion.div>

          {/* Trip Control */}
          <motion.div variants={item}>
            <Card className="text-center">
              <AnimatePresence mode="wait">
                {!tripActive ? (
                  <motion.div key="start" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}>
                    <p className="text-sm text-text-secondary mb-4">Ready to start your trip?</p>
                    <Button
                      size="xl"
                      className="w-full glow-green text-lg"
                      onClick={() => { setTripActive(true); setTripData({ distance: 0, fuel: 0, co2: 0, time: 0 }); }}
                    >
                      <Play className="h-5 w-5" />
                      Start Trip
                    </Button>
                  </motion.div>
                ) : (
                  <motion.div key="active" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} className="space-y-4">
                    <div className="flex items-center justify-center gap-2 text-success">
                      <span className="w-2 h-2 rounded-full bg-success animate-pulse" />
                      <span className="text-sm font-medium">Trip in progress</span>
                    </div>

                    {/* Live Trip Stats */}
                    <div className="grid grid-cols-2 gap-3">
                      <div className="glass rounded-xl p-3 text-center">
                        <Route className="h-4 w-4 text-primary mx-auto mb-1" />
                        <p className="text-xl font-bold">{tripData.distance}</p>
                        <p className="text-xs text-text-secondary">km</p>
                      </div>
                      <div className="glass rounded-xl p-3 text-center">
                        <Clock className="h-4 w-4 text-secondary mx-auto mb-1" />
                        <p className="text-xl font-bold">{formatTime(tripData.time)}</p>
                        <p className="text-xs text-text-secondary">duration</p>
                      </div>
                      <div className="glass rounded-xl p-3 text-center">
                        <Fuel className="h-4 w-4 text-warning mx-auto mb-1" />
                        <p className="text-xl font-bold">{tripData.fuel}</p>
                        <p className="text-xs text-text-secondary">liters</p>
                      </div>
                      <div className="glass rounded-xl p-3 text-center">
                        <Wind className="h-4 w-4 text-accent mx-auto mb-1" />
                        <p className="text-xl font-bold">{tripData.co2}</p>
                        <p className="text-xs text-text-secondary">kg CO₂</p>
                      </div>
                    </div>

                    <Button
                      variant="danger"
                      size="lg"
                      className="w-full"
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
            <Card>
              <div className="flex items-center justify-between mb-3">
                <h3 className="font-semibold text-sm">Eco Score</h3>
                <span className="text-2xl font-bold text-primary">87</span>
              </div>
              <ProgressBar value={87} color="primary" size="md" />
              <p className="text-xs text-text-secondary mt-2">
                <TrendingUp className="inline h-3 w-3 text-success mr-1" />
                +5 points from last week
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
    </div>
  );
}
