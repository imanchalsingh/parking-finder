"use client";

import dynamic from "next/dynamic";
import { useMemo, useState, useEffect } from "react";

// React-Leaflet dynamic imports
const MapContainer = dynamic(
  () => import("react-leaflet").then((m) => m.MapContainer),
  {
    ssr: false,
    loading: () => (
      <div className="h-full w-full bg-black flex items-center justify-center rounded-lg border-2 border-neon-purple">
        <div className="text-neon-blue text-lg font-semibold">
          Loading map...
        </div>
      </div>
    ),
  }
);
const TileLayer = dynamic(() => import("react-leaflet").then((m) => m.TileLayer), { ssr: false });
const Marker = dynamic(() => import("react-leaflet").then((m) => m.Marker), { ssr: false });
const Popup = dynamic(() => import("react-leaflet").then((m) => m.Popup), { ssr: false });

export function Map({ center, parkings, selectedLocation, onParkingSelect }) {
  const [mounted, setMounted] = useState(false);
  const [L, setLeaflet] = useState(null); // Leaflet instance

  // Dynamically load Leaflet on client
  useEffect(() => {
    import("leaflet").then((mod) => setLeaflet(mod));
    setMounted(true);
  }, []);

  const parkingIcon = useMemo(() => {
    if (!mounted || !L) return null;

    return new L.Icon({
      iconUrl:
        "data:image/svg+xml;base64," +
        btoa(`
        <svg width="30" height="45" viewBox="0 0 30 45" xmlns="http://www.w3.org/2000/svg">
          <defs>
            <linearGradient id="parkingGrad" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" style="stop-color:#ff0088;stop-opacity:1" />
              <stop offset="100%" style="stop-color:#bf00ff;stop-opacity:1" />
            </linearGradient>
            <filter id="neonGlow">
              <feGaussianBlur stdDeviation="3" result="coloredBlur"/>
              <feMerge>
                <feMergeNode in="coloredBlur"/>
                <feMergeNode in="SourceGraphic"/>
              </feMerge>
            </filter>
          </defs>
          <path d="M15 0C6.7 0 0 6.7 0 15C0 26 15 45 15 45S30 26 30 15C30 6.7 23.3 0 15 0Z" fill="url(#parkingGrad)" filter="url(#neonGlow)"/>
          <path d="M15 8C11.1 8 8 11.1 8 15C8 18.9 11.1 22 15 22C18.9 22 22 18.9 22 15C22 11.1 18.9 8 15 8Z" fill="#000"/>
          <text x="15" y="17" text-anchor="middle" fill="#00ff88" font-size="8" font-weight="bold">P</text>
        </svg>
      `),
      iconSize: [30, 45],
      iconAnchor: [15, 45],
      popupAnchor: [0, -45],
    });
  }, [mounted, L]);

  const locationIcon = useMemo(() => {
    if (!mounted || !L) return null;

    return new L.Icon({
      iconUrl:
        "data:image/svg+xml;base64," +
        btoa(`
        <svg width="25" height="25" viewBox="0 0 25 25" xmlns="http://www.w3.org/2000/svg">
          <defs>
            <radialGradient id="locationGrad" cx="50%" cy="50%" r="50%">
              <stop offset="0%" style="stop-color:#00ff88;stop-opacity:1" />
              <stop offset="100%" style="stop-color:#00a2ff;stop-opacity:1" />
            </radialGradient>
            <filter id="pulseGlow">
              <feGaussianBlur in="SourceGraphic" stdDeviation="2" result="blur"/>
              <feColorMatrix in="blur" mode="matrix" values="1 0 0 0 0  0 1 0 0 0  0 0 1 0 0  0 0 0 18 -7" result="pulse"/>
            </filter>
          </defs>
          <circle cx="12.5" cy="12.5" r="10" fill="url(#locationGrad)" filter="url(#pulseGlow)"/>
          <circle cx="12.5" cy="12.5" r="4" fill="#000"/>
        </svg>
      `),
      iconSize: [25, 25],
      iconAnchor: [12.5, 12.5],
      popupAnchor: [0, -12.5],
    });
  }, [mounted, L]);

  if (!mounted || !L) {
    return (
      <div className="h-full w-full bg-black flex items-center justify-center rounded-lg border-2 border-neon-cyan">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-neon-green mx-auto mb-4"></div>
          <div className="text-neon-blue text-lg font-semibold">
            Initializing Map...
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="h-full w-full rounded-xl border-2 border-neon-purple shadow-glow-purple overflow-hidden">
      <MapContainer
        center={center}
        zoom={14}
        style={{ height: "100%", width: "100%" }}
        scrollWheelZoom={true}
        className="neon-map"
      >
        <TileLayer
          attribution='&copy; OpenStreetMap contributors'
          url="https://{s}.basemaps.cartocdn.com/dark_all/{z}/{x}/{y}{r}.png"
        />

        {selectedLocation && locationIcon && (
          <Marker
            position={[selectedLocation.latitude, selectedLocation.longitude]}
            icon={locationIcon}
          >
            <Popup>
              <div className="bg-black text-neon-green p-3 rounded-xl border-2 border-neon-cyan max-w-xs neon-glow">
                <div className="text-sm font-bold flex items-center gap-2">
                  <span className="text-neon-pink">📍</span> Your Location
                </div>
                <div className="text-xs text-neon-blue mt-2 font-medium">
                  {selectedLocation.address}
                </div>
              </div>
            </Popup>
          </Marker>
        )}

        {parkings.map((parking) => (
          <Marker
            key={parking.id}
            position={[parking.latitude, parking.longitude]}
            icon={parkingIcon}
            eventHandlers={{ click: () => onParkingSelect(parking) }}
          >
            <Popup>
              <div className="bg-black text-neon-green p-4 rounded-xl border-2 border-neon-pink max-w-xs neon-glow">
                <div className="font-bold text-lg text-neon-cyan mb-2">
                  {parking.name}
                </div>
                <div className="text-neon-blue text-sm mb-1">
                  🅿️ {parking.availableSpots} spots available
                </div>
                <div className="text-neon-pink font-bold text-lg mb-2">
                  ${parking.pricePerHour}/hr
                </div>
                <div className="text-xs text-neon-purple font-medium">
                  {parking.address}
                </div>
                <div className="flex gap-1 mt-2">
                  {parking.features?.slice(0, 3).map((feature, idx) => (
                    <span
                      key={idx}
                      className="text-xs bg-neon-green/20 text-neon-green px-2 py-1 rounded"
                    >
                      {feature}
                    </span>
                  ))}
                </div>
              </div>
            </Popup>
          </Marker>
        ))}
      </MapContainer>
    </div>
  );
}
