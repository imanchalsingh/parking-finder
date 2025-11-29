"use client";

import { useState, useRef, useEffect } from "react";
import { Search, Loader2, Navigation } from "lucide-react";
import { debounce } from "@/lib/utils";

export function SearchBar({ onLocationSelect }) {
  const [query, setQuery] = useState("");
  const [suggestions, setSuggestions] = useState([]);
  const [isLoading, setIsLoading] = useState(false);
  const [showSuggestions, setShowSuggestions] = useState(false);
  const [isClient, setIsClient] = useState(false);

  const inputRef = useRef(null);
  const blurTimeoutRef = useRef(null);

  useEffect(() => {
    const timer = setTimeout(() => {
      setIsClient(true);
    }, 0);

    return () => clearTimeout(timer);
  }, []);

  const debouncedSearch = useRef(
    debounce(async (searchQuery) => {
      if (!searchQuery.trim()) {
        setSuggestions([]);
        setIsLoading(false);
        return;
      }

      setIsLoading(true);
      try {
        const response = await fetch(
          `/api/geocode?q=${encodeURIComponent(searchQuery)}&limit=5`
        );

        if (!response.ok) {
          throw new Error("Failed to fetch suggestions");
        }

        const data = await response.json();
        setSuggestions(data);
        setShowSuggestions(true);
      } catch (error) {
        console.error("Error fetching location suggestions:", error);
        setSuggestions([]);
      } finally {
        setIsLoading(false);
      }
    }, 300)
  ).current;

  const handleInputChange = (e) => {
    const value = e.target.value;
    setQuery(value);

    if (value.trim()) {
      setIsLoading(true);
      debouncedSearch(value);
    } else {
      setSuggestions([]);
      setShowSuggestions(false);
      setIsLoading(false);
    }
  };

  const handleSuggestionClick = async (suggestion) => {
    const location = {
      address: suggestion.display_name,
      latitude: parseFloat(suggestion.lat),
      longitude: parseFloat(suggestion.lon),
    };

    setQuery(suggestion.display_name);
    setShowSuggestions(false);
    setSuggestions([]);
    onLocationSelect(location);
  };

  const getCurrentLocation = () => {
    if (!isClient) return;

    if (navigator.geolocation) {
      setIsLoading(true);
      navigator.geolocation.getCurrentPosition(
        async (position) => {
          const { latitude, longitude } = position.coords;

          try {
            const response = await fetch(
              `/api/reverse-geocode?lat=${latitude}&lon=${longitude}`
            );

            if (!response.ok) throw new Error("Failed to get current location");

            const data = await response.json();

            const location = {
              address: data.display_name,
              latitude,
              longitude,
            };

            setQuery(data.display_name);
            setShowSuggestions(false);
            onLocationSelect(location);
          } catch (error) {
            console.error("Error:", error);
            alert("Unable to get your current location. Please try again.");
          } finally {
            setIsLoading(false);
          }
        },
        (error) => {
          console.error("Location error:", error);
          setIsLoading(false);

          let errorMessage = "Unable to get your current location. ";

          switch (error.code) {
            case error.PERMISSION_DENIED:
              errorMessage +=
                "Please enable location permissions in your browser settings.";
              break;
            case error.POSITION_UNAVAILABLE:
              errorMessage += "Location information is unavailable.";
              break;
            case error.TIMEOUT:
              errorMessage += "Location request timed out.";
              break;
            default:
              errorMessage += "An unknown error occurred.";
          }

          alert(errorMessage);
        },
        {
          enableHighAccuracy: true,
          timeout: 10000,
          maximumAge: 60000,
        }
      );
    } else {
      alert("Geolocation is not supported by your browser.");
    }
  };

  const handleInputFocus = () => {
    if (suggestions.length > 0) {
      setShowSuggestions(true);
    }
  };

  const handleInputBlur = () => {
    if (blurTimeoutRef.current) clearTimeout(blurTimeoutRef.current);

    blurTimeoutRef.current = setTimeout(() => {
      setShowSuggestions(false);
    }, 200);
  };

  useEffect(() => {
    return () => {
      if (blurTimeoutRef.current) {
        clearTimeout(blurTimeoutRef.current);
      }
    };
  }, []);

  if (!isClient) {
    return (
      <div className="relative w-full max-w-2xl mx-auto">
        <div className="relative">
          <Search className="absolute left-4 top-1/2 transform -translate-y-1/2 text-neon-purple h-5 w-5 neon-glow" />
          <input
            type="text"
            placeholder="Search for a location or address..."
            className="w-full pl-12 pr-20 py-4 border-2 border-neon-cyan/30 rounded-2xl bg-black text-neon-green placeholder-neon-purple/60"
            disabled
          />
          <button
            disabled
            className="absolute right-3 top-1/2 transform -translate-y-1/2 p-2 text-neon-purple/50"
          >
            <Navigation className="h-5 w-5" />
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="relative w-full max-w-2xl mx-auto">
      <div className="relative">
        <Search className="absolute left-4 top-1/2 transform -translate-y-1/2 text-neon-purple h-5 w-5 neon-glow" />

        <input
          ref={inputRef}
          type="text"
          value={query}
          onChange={handleInputChange}
          onFocus={handleInputFocus}
          onBlur={handleInputBlur}
          placeholder="Search for a location or address..."
          className="w-full pl-12 pr-20 py-4 border-2 border-neon-cyan/30 rounded-2xl bg-black text-neon-green placeholder-neon-purple/60 focus:border-neon-cyan"
        />

        <button
          onClick={getCurrentLocation}
          disabled={isLoading}
          className="absolute right-3 top-1/2 transform -translate-y-1/2 p-2 text-neon-blue disabled:text-neon-purple/30"
          title="Use current location"
        >
          {isLoading ? (
            <Loader2 className="h-5 w-5 animate-spin" />
          ) : (
            <Navigation className="h-5 w-5" />
          )}
        </button>
      </div>

      {showSuggestions && (suggestions.length > 0 || isLoading) && (
        <div className="absolute z-50 w-full mt-3 bg-black/95 border-2 border-neon-purple rounded-2xl max-h-80 overflow-auto">
          {isLoading ? (
            <div className="flex items-center justify-center px-6 py-4">
              <Loader2 className="h-5 w-5 animate-spin mr-3" />
              <span className="text-neon-blue text-sm font-semibold">
                Searching locations...
              </span>
            </div>
          ) : (
            suggestions.map((suggestion, index) => (
              <button
                key={`${suggestion.lat}-${suggestion.lon}-${index}`}
                onClick={() => handleSuggestionClick(suggestion)}
                className="w-full px-6 py-4 text-left hover:bg-neon-purple/10 border-b border-neon-purple/20 group"
              >
                <div className="text-sm font-bold text-neon-green truncate">
                  {suggestion.address?.name ||
                    suggestion.display_name.split(",")[0]}
                </div>

                <div className="text-xs text-neon-blue truncate">
                  {suggestion.display_name}
                </div>
              </button>
            ))
          )}
        </div>
      )}

      {showSuggestions && suggestions.length === 0 && query.trim() && !isLoading && (
        <div className="absolute z-50 w-full mt-3 bg-black/95 border-2 border-neon-pink rounded-2xl p-6">
          <div className="text-center text-neon-pink font-bold text-lg mb-2">
            🎯 No locations found
          </div>
          <div className="text-neon-blue text-sm">
            Try a different search term or check your spelling
          </div>
        </div>
      )}
    </div>
  );
}
