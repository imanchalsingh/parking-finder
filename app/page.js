"use client";

import { useState } from "react";
import { Header } from "@/components/Header";
import { SearchBar } from "@/components/SearchBar";
import { ParkingList } from "@/components/ParkingList";
import { calculateDistance } from "@/lib/utils";
import HomePage from "@/components/HomePage";
import { Map } from "@/components/Map";

// Enhanced mock data with more realistic parking spots
const generateParkingSpots = (centerLat, centerLon, count = 20) => {
  const spots = [];
  const features = [
    "wifi",
    "security",
    "payment",
    "ev-charging",
    "covered",
    "valet",
  ];

  for (let i = 1; i <= count; i++) {
    const radius = 5; // km
    const randomRadius = Math.random() * radius;
    const randomAngle = Math.random() * 2 * Math.PI;

    const latOffset = (randomRadius / 111.32) * Math.cos(randomAngle);
    const lonOffset =
      (randomRadius / (111.32 * Math.cos((centerLat * Math.PI) / 180))) *
      Math.sin(randomAngle);

    const latitude = centerLat + latOffset;
    const longitude = centerLon + lonOffset;

    const availableSpots = Math.floor(Math.random() * 50) + 5;
    const totalSpots = availableSpots + Math.floor(Math.random() * 50);

    spots.push({
      id: `spot-${i}`,
      name: `Parking Spot ${i}`,
      address: `${Math.floor(Math.random() * 1000) + 1} ${
        ["Main St", "Oak Ave", "Park Rd", "City Blvd", "Central Ave"][i % 5]
      }`,
      latitude,
      longitude,
      totalSpots,
      availableSpots,
      pricePerHour: Math.floor(Math.random() * 15) + 5,
      distance: 0,
      rating: Number((Math.random() * 1.5 + 3.5).toFixed(1)),
      image: `https://images.unsplash.com/photo-${
        [
          "1485231188200-9d3f46df7fb7",
          "1556740754-84a7c6b13d7b",
          "1547869850-c6c066aa38d5",
          "1560518883-ce09059eeffa",
          "1506905925346-21bda4d32df4",
          "1579537459927-50d31d31f59e",
        ][i % 6]
      }?w=400&auto=format&fit=crop`,
      features: features.slice(0, Math.floor(Math.random() * 4) + 1),
    });
  }

  return spots;
};

// Popular locations with realistic parking data
const popularLocations = {
  newYork: { lat: 40.7128, lon: -74.006, name: "New York" },
  london: { lat: 51.5074, lon: -0.1278, name: "London" },
  tokyo: { lat: 35.6762, lon: 139.6503, name: "Tokyo" },
  paris: { lat: 48.8566, lon: 2.3522, name: "Paris" },
  sydney: { lat: -33.8688, lon: 151.2093, name: "Sydney" },
  delhi: { lat: 28.6139, lon: 77.209, name: "Delhi" },
  mumbai: { lat: 19.076, lon: 72.8777, name: "Mumbai" },
  bangalore: { lat: 12.9716, lon: 77.5946, name: "Bangalore" },
};

export default function Home() {
  const [selectedLocation, setSelectedLocation] = useState(null);
  const [isLoading, setIsLoading] = useState(false);
  const [selectedParking, setSelectedParking] = useState(null);
  const [view, setView] = useState("list");
  const [searchRadius, setSearchRadius] = useState(5);

  const defaultCenter = [40.7128, -74.006];

  const [allParkings, setAllParkings] = useState(() =>
    generateParkingSpots(defaultCenter[0], defaultCenter[1], 25)
  );

  const [filteredParkings, setFilteredParkings] = useState(() =>
    generateParkingSpots(defaultCenter[0], defaultCenter[1], 25).slice(0, 12)
  );

  const handleLocationSelect = (location) => {
    setSelectedLocation(location);
    setIsLoading(true);

    setTimeout(() => {
      const newParkings = generateParkingSpots(
        location.latitude,
        location.longitude,
        25
      );

      const parkingsWithDistance = newParkings
        .map((parking) => ({
          ...parking,
          distance: calculateDistance(
            location.latitude,
            location.longitude,
            parking.latitude,
            parking.longitude
          ),
        }))
        .filter((parking) => parking.distance <= searchRadius)
        .sort((a, b) => a.distance - b.distance);

      setAllParkings(newParkings);
      setFilteredParkings(parkingsWithDistance);
      setIsLoading(false);
    }, 800);
  };

  const handleParkingSelect = (parking) => {
    setSelectedParking(parking);
  };

  const handleRadiusChange = (radius) => {
    setSearchRadius(radius);
    if (selectedLocation) {
      const filtered = allParkings
        .map((parking) => ({
          ...parking,
          distance: calculateDistance(
            selectedLocation.latitude,
            selectedLocation.longitude,
            parking.latitude,
            parking.longitude
          ),
        }))
        .filter((parking) => parking.distance <= radius)
        .sort((a, b) => a.distance - b.distance);

      setFilteredParkings(filtered);
    }
  };

  const getCurrentCenter = () => {
    if (selectedParking) return [selectedParking.latitude, selectedParking.longitude];
    if (selectedLocation) return [selectedLocation.latitude, selectedLocation.longitude];
    return defaultCenter;
  };

  const quickSearch = (city) => {
    const location = popularLocations[city];
    const searchLocation = {
      address: `${location.name}, City Center`,
      latitude: location.lat,
      longitude: location.lon,
    };
    setSelectedLocation(searchLocation);
    handleLocationSelect(searchLocation);
  };

  return (
    <div className="min-h-screen bg-black text-white">
      <Header />

      <section>
        <HomePage />
      </section>

      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Search Section */}
        <section className="mb-8">
          <div className="text-center mb-6">
            <p className="text-neon-blue">
              Search for available parking spots near your destination
            </p>
          </div>

          {/* Quick Search Buttons */}
          <div className="flex flex-wrap justify-center gap-2 mb-4">
            {Object.entries(popularLocations).map(([key, city]) => (
              <button
                key={key}
                onClick={() => quickSearch(key)}
                className="px-3 py-1 text-sm bg-neon-purple/20 text-neon-purple rounded-full hover:bg-neon-purple/30 transition-colors border border-neon-purple/50 hover:border-neon-purple"
              >
                {city.name}
              </button>
            ))}
          </div>

          <SearchBar onLocationSelect={handleLocationSelect} />

          {selectedLocation && (
            <div className="mt-4 flex items-center justify-center space-x-4">
              <span className="text-sm text-neon-blue">Search Radius:</span>
              <div className="flex space-x-2">
                {[1, 3, 5, 10].map((radius) => (
                  <button
                    key={radius}
                    onClick={() => handleRadiusChange(radius)}
                    className={`px-3 py-1 text-sm rounded-full transition-colors border ${
                      searchRadius === radius
                        ? "bg-neon-green text-black border-neon-green"
                        : "bg-black text-neon-blue border-neon-blue/50 hover:bg-neon-blue/10 hover:border-neon-blue"
                    }`}
                  >
                    {radius} km
                  </button>
                ))}
              </div>
            </div>
          )}
        </section>

        {/* View Toggle */}
        <div className="flex justify-between items-center mb-6">
          <div>
            {selectedLocation && (
              <div className="text-sm text-neon-blue">
                Showing {filteredParkings.length} parking spots within{" "}
                {searchRadius}km of{" "}
                <span className="font-semibold text-neon-green">
                  {selectedLocation.address.split(",")[0]}
                </span>
              </div>
            )}
          </div>

          <div className="bg-black rounded-lg p-1 border border-neon-purple">
            <button
              onClick={() => setView("list")}
              className={`px-4 py-2 rounded-md font-medium transition-colors ${
                view === "list"
                  ? "bg-neon-green text-black"
                  : "text-neon-blue hover:text-neon-green"
              }`}
            >
              List View
            </button>
            <button
              onClick={() => setView("map")}
              className={`px-4 py-2 rounded-md font-medium transition-colors ${
                view === "map"
                  ? "bg-neon-green text-black"
                  : "text-neon-blue hover:text-neon-green"
              }`}
            >
              Map View
            </button>
          </div>
        </div>

        {view === "list" ? (
          <section>
            <ParkingList
              parkings={filteredParkings}
              onParkingSelect={handleParkingSelect}
              isLoading={isLoading}
            />
          </section>
        ) : (
          <section className="h-[600px] rounded-lg overflow-hidden border border-neon-purple shadow-glow">
            <Map
              center={getCurrentCenter()}
              parkings={filteredParkings}
              selectedLocation={selectedLocation}
              onParkingSelect={handleParkingSelect}
            />
          </section>
        )}

        {!isLoading && selectedLocation && filteredParkings.length === 0 && (
          <div className="text-center py-12">
            <div className="text-neon-blue text-lg mb-4">
              No parking spots found within {searchRadius}km of this location.
            </div>
            <button
              onClick={() => handleRadiusChange(10)}
              className="px-6 py-2 bg-neon-green text-black rounded-lg hover:bg-neon-green/80 transition-colors font-bold"
            >
              Try increasing search radius
            </button>
          </div>
        )}
      </main>
    </div>
  );
}
