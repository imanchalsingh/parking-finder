"use client";

import dynamic from "next/dynamic";

// Dynamically import the Map component with no SSR
const MapComponent = dynamic(() => import("./Map").then((mod) => mod.Map), {
  ssr: false,
  loading: () => (
    <div className="h-full w-full bg-black flex items-center justify-center rounded-lg border border-neon-purple">
      <div className="text-center">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-neon-green mx-auto mb-4"></div>
        <div className="text-neon-blue">Loading map...</div>
      </div>
    </div>
  ),
});

export default function DynamicMap({
  center,
  parkings,
  selectedLocation,
  onParkingSelect,
}) {
  return (
    <MapComponent
      center={center}
      parkings={parkings}
      selectedLocation={selectedLocation}
      onParkingSelect={onParkingSelect}
    />
  );
}
