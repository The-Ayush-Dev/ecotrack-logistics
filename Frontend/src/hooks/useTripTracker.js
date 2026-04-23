import { useState, useEffect, useRef } from 'react';

// Haversine formula to calculate distance in km
const calculateDistance = (lat1, lon1, lat2, lon2) => {
  const R = 6371; // Earth's radius in km
  const dLat = (lat2 - lat1) * (Math.PI / 180);
  const dLon = (lon2 - lon1) * (Math.PI / 180);
  const a =
    Math.sin(dLat / 2) * Math.sin(dLat / 2) +
    Math.cos(lat1 * (Math.PI / 180)) *
    Math.cos(lat2 * (Math.PI / 180)) *
    Math.sin(dLon / 2) *
    Math.sin(dLon / 2);
  const c = 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a));
  return R * c;
};

export function useTripTracker({ active = false, vehicleMileage = 15 }) {
  const [currentPosition, setCurrentPosition] = useState(null); // { lat, lng }
  const [routeCoordinates, setRouteCoordinates] = useState([]); // [[lng, lat], ...]
  const [distance, setDistance] = useState(0); // km
  const [speed, setSpeed] = useState(0); // km/h
  const [fuel, setFuel] = useState(0); // Liters
  const [co2, setCo2] = useState(0); // kg
  const [ecoScore, setEcoScore] = useState(100);
  const [duration, setDuration] = useState(0); // seconds
  const [error, setError] = useState(null);

  const watchIdRef = useRef(null);
  const prevPositionRef = useRef(null);
  const prevTimeRef = useRef(null);
  const timerRef = useRef(null);

  // Stop tracking logic
  const stopTracking = () => {
    if (watchIdRef.current !== null) {
      navigator.geolocation.clearWatch(watchIdRef.current);
      watchIdRef.current = null;
    }
    if (timerRef.current) {
      clearInterval(timerRef.current);
      timerRef.current = null;
    }
  };

  // Get initial position safely on mount so the map shows location BEFORE trip starts
  useEffect(() => {
    if ('geolocation' in navigator) {
      navigator.geolocation.getCurrentPosition(
        (pos) => {
          if (!currentPosition) {
            setCurrentPosition({
              lat: pos.coords.latitude,
              lng: pos.coords.longitude,
              heading: pos.coords.heading || 0
            });
          }
        },
        (err) => console.log('Initial location fetch failed', err),
        { enableHighAccuracy: false, maximumAge: Infinity }
      );
    }
  }, []);

  useEffect(() => {
    if (!active) {
      stopTracking();
      return;
    }

    // Auto-reset stats when a new trip starts
    setDistance(0);
    setSpeed(0);
    setFuel(0);
    setCo2(0);
    setEcoScore(100);
    setDuration(0);
    setRouteCoordinates([]);
    prevPositionRef.current = null;
    prevTimeRef.current = null;
    setError(null);

    if (!('geolocation' in navigator)) {
      setError('Geolocation is not supported by your browser.');
      return;
    }

    // Start timer
    timerRef.current = setInterval(() => {
      setDuration((prev) => prev + 1);
    }, 1000);

    watchIdRef.current = navigator.geolocation.watchPosition(
      (position) => {
        const { latitude, longitude, speed: gpsSpeed, heading } = position.coords;
        const now = position.timestamp || Date.now();

        setCurrentPosition({ lat: latitude, lng: longitude, heading });

        setRouteCoordinates((prev) => {
          // Add constraint to avoid massive arrays in memory if left running for days
          const newPath = [...prev, [longitude, latitude]];
          if (newPath.length > 5000) return newPath.slice(-5000);
          return newPath;
        });

        if (prevPositionRef.current && prevTimeRef.current) {
          const prevLat = prevPositionRef.current.lat;
          const prevLng = prevPositionRef.current.lng;

          const distIncrement = calculateDistance(prevLat, prevLng, latitude, longitude);

          // Ignore noise (< 5 meters)
          if (distIncrement > 0.005) {
            setDistance((prev) => prev + distIncrement);

            // Calculate Speed
            let currentSpeed = 0;
            if (gpsSpeed !== null && gpsSpeed !== undefined) {
              currentSpeed = gpsSpeed * 3.6; // m/s to km/h
            } else {
              const timeDiffHours = (now - prevTimeRef.current) / 1000 / 3600;
              if (timeDiffHours > 0) {
                currentSpeed = distIncrement / timeDiffHours;
              }
            }

            setSpeed((prevSpeed) => {
              // Eco Score Penalties
              if (currentSpeed > 80) {
                // High speed penalty
                setEcoScore((s) => Math.max(0, s - 0.1));
              }
              // Sudden brake penalty (drop by > 15 km/h in 1 tick)
              if (prevSpeed - currentSpeed > 15) {
                setEcoScore((s) => Math.max(0, s - 1));
              }

              return currentSpeed; // Update speed state
            });

          } else {
            // If standing still, speed is 0
            setSpeed(0);
          }
        } else {
          // Initialize tracking start
        }

        prevPositionRef.current = { lat: latitude, lng: longitude };
        prevTimeRef.current = now;
      },
      (err) => {
        console.error("Geolocation Error:", err);
        if (err.code === 1) {
          setError('Location permission denied. Please allow access.');
          stopTracking();
        } else if (err.code === 3) {
          console.warn('Location timeout, keep trying...');
          // Don't set a hard error for timeouts, let it naturally retry
        } else {
          setError('Unable to retrieve your location. Ensure GPS is on.');
        }
      },
      {
        enableHighAccuracy: true,
        maximumAge: 5000,
        // Removed timeout to prevent it aggressively failing on desktops
      }
    );

    return () => {
      stopTracking();
    };
  }, [active]);

  // Recalculate fuel and CO2 whenever distance updates
  useEffect(() => {
    if (distance > 0) {
      const fuelUsed = distance / vehicleMileage;
      const co2Emitted = fuelUsed * 2.31;
      setFuel(fuelUsed);
      setCo2(co2Emitted);
    }
  }, [distance, vehicleMileage]);

  // Reset tracking state
  const resetTrip = () => {
    setDistance(0);
    setSpeed(0);
    setFuel(0);
    setCo2(0);
    setEcoScore(100);
    setDuration(0);
    setRouteCoordinates([]);
    setCurrentPosition(null);
    prevPositionRef.current = null;
    prevTimeRef.current = null;
    setError(null);
  };

  return {
    currentPosition,
    routeCoordinates,
    distance: distance.toFixed(2),
    speed: Math.round(speed),
    fuel: fuel.toFixed(2),
    co2: co2.toFixed(2),
    ecoScore: Math.round(ecoScore),
    duration,
    error,
    resetTrip
  };
}
