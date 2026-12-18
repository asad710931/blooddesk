// src/app/location/page.tsx
'use client';

import { useState,useEffect } from 'react';

interface LocationCoords {
  latitude: number;
  longitude: number;
}

export default function LocationPage() {
  const [location, setLocation] = useState<LocationCoords | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [loading, setLoading] = useState<boolean>(false);
  
  useEffect(()=>{},[])
  const handleGetLocation = () => {
    // 1. Guard check for SSR environment and browser support
    if (typeof window === 'undefined' || !navigator.geolocation) {
      setError('Geolocation is not supported by your browser.');
      return;
    }

    setLoading(true);
    setError(null);

    const options: PositionOptions = {
      enableHighAccuracy: true, // Forces precise readings (like GPS) when available
      timeout: 10000,           // Give up after 10 seconds
      maximumAge: 0,            // Do not use a cached position
    };

    // 2. Request the browser's current position
    navigator.geolocation.getCurrentPosition(
      (position) => {
        setLocation({
          latitude: position.coords.latitude,
          longitude: position.coords.longitude,
        });
        setLoading(false);
      },
      (geoError) => {
        // Handle explicit error states gracefully
        switch (geoError.code) {
          case geoError.PERMISSION_DENIED:
            setError('Permission denied. Please enable location access in your settings.');
            break;
          case geoError.POSITION_UNAVAILABLE:
            setError('Location information is unavailable.');
            break;
          case geoError.TIMEOUT:
            setError('The request to get user location timed out.');
            break;
          default:
            setError('An unknown error occurred.');
            break;
        }
        setLoading(false);
      },
      options
    );
  };

  return (
    <div style={{ padding: '2rem', fontFamily: 'sans-serif' }}>
      <h1>Find My Location</h1>
      <button 
        onClick={handleGetLocation} 
        disabled={loading}
        style={{ padding: '0.5rem 1rem', cursor: loading ? 'not-allowed' : 'pointer' }}
      >
        {loading ? 'Locating...' : 'Get Current Location'}
      </button>

      {error && <p style={{ color: 'red', marginTop: '1rem' }}>{error}</p>}

      {location && (
        <div style={{ marginTop: '1rem', background: '#f0f0f0', padding: '1rem', borderRadius: '4px' }}>
          <p><strong>Latitude:</strong> {location.latitude}</p>
          <p><strong>Longitude:</strong> {location.longitude}</p>
          <a 
            href={`https://google.com{location.latitude},${location.longitude}`} 
            target="_blank" 
            rel="noopener noreferrer"
            style={{ color: 'blue', textDecoration: 'underline' }}
          >
            View on Google Maps
          </a>
        </div>
      )}
    </div>
  );
}
