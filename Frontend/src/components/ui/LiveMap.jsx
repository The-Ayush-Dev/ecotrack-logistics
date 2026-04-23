import React, { useRef, useEffect } from 'react';
import mapboxgl from 'mapbox-gl';

// Load Mapbox API key from environment variables
mapboxgl.accessToken = import.meta.env.VITE_MAPBOX_ACCESS_TOKEN;

export default function LiveMap({ currentPosition, routeCoordinates, isTracking }) {
  const mapContainer = useRef(null);
  const map = useRef(null);
  const marker = useRef(null);
  const [isLoaded, setIsLoaded] = React.useState(false);

  useEffect(() => {
    const m = new mapboxgl.Map({
      container: mapContainer.current,
      style: 'mapbox://styles/mapbox/dark-v11',
      center: currentPosition ? [currentPosition.lng, currentPosition.lat] : [72.8777, 19.0760],
      zoom: 15,
      pitch: 45,
      bearing: currentPosition?.heading || 0,
      interactive: true
    });

    map.current = m;

    m.on('load', () => {
      if (!map.current) return; // Prevent updates if already unmounted

      m.addSource('route', {
        type: 'geojson',
        data: {
          type: 'Feature',
          properties: {},
          geometry: {
            type: 'LineString',
            coordinates: routeCoordinates.length >= 2 ? routeCoordinates : (currentPosition ? [[currentPosition.lng, currentPosition.lat], [currentPosition.lng, currentPosition.lat]] : [[72.8777, 19.0760], [72.8777, 19.0760]])
          }
        }
      });

      m.addLayer({
        id: 'route-trail',
        type: 'line',
        source: 'route',
        layout: { 'line-join': 'round', 'line-cap': 'round' },
        paint: {
          'line-color': '#10b981',
          'line-width': 6,
          'line-opacity': 0.8
        }
      });

      const markerEl = document.createElement('div');
      markerEl.className = 'vehicle-marker';
      markerEl.style.width = '24px';
      markerEl.style.height = '24px';
      markerEl.style.backgroundColor = '#10b981';
      markerEl.style.border = '3px solid white';
      markerEl.style.borderRadius = '50%';
      markerEl.style.boxShadow = '0 0 15px 5px rgba(16, 185, 129, 0.4)';

      marker.current = new mapboxgl.Marker({ element: markerEl })
        .setLngLat(currentPosition ? [currentPosition.lng, currentPosition.lat] : [72.8777, 19.0760])
        .addTo(m);

      setIsLoaded(true);
    });

    return () => {
      setIsLoaded(false);
      m.remove();
      map.current = null;
    };
  }, []);
  // Only run once on mount

  // Update logic when position or tracking changes
  useEffect(() => {
    if (!map.current || !isLoaded || !currentPosition) return;

    try {
      // Smoothly fly to the new center
      if (isTracking) {
        map.current.flyTo({
          center: [currentPosition.lng, currentPosition.lat],
          zoom: 16,
          speed: 1.2,
          curve: 1.4,
          easing: (t) => t,
          essential: true,
          bearing: currentPosition.heading || map.current.getBearing()
        });
      }

      // Move the marker
      if (marker.current) {
        marker.current.setLngLat([currentPosition.lng, currentPosition.lat]);
      }

      // Update the drawn polyline path
      const source = map.current.getSource('route');
      if (source && routeCoordinates.length >= 2) {
        source.setData({
          type: 'Feature',
          properties: {},
          geometry: {
            type: 'LineString',
            coordinates: routeCoordinates
          }
        });
      }
    } catch (err) {
      console.error('Error updating map:', err);
    }
  }, [currentPosition, routeCoordinates, isTracking, isLoaded]);

  return (
    <div className="absolute inset-0 rounded-2xl overflow-hidden glass-card">
      <div ref={mapContainer} className="h-full w-full" />
      {/* Decorative gradient overlay */}
      <div className="absolute inset-x-0 bottom-0 h-24 bg-gradient-to-t from-dark to-transparent pointer-events-none z-10" />
      <div className="absolute inset-x-0 top-0 h-16 bg-gradient-to-b from-dark to-transparent pointer-events-none z-10" />
    </div>
  );
}
