import {
  MapPin,
  Star,
  Car,
  Wifi,
  Camera,
  CreditCard,
  Zap,
  Shield,
  ParkingCircle,
} from "lucide-react";
import { cn } from "@/lib/utils";
import { useState } from "react";

export function ParkingCard({ parking, onCardClick }) {
  const getFeatureIcon = (feature) => {
    switch (feature) {
      case "wifi":
        return <Wifi className="h-4 w-4" />;
      case "security":
        return <Shield className="h-4 w-4" />;
      case "payment":
        return <CreditCard className="h-4 w-4" />;
      case "ev-charging":
        return <Zap className="h-4 w-4" />;
      case "covered":
        return <Camera className="h-4 w-4" />;
      default:
        return null;
    }
  };

  const getFeatureName = (feature) => {
    switch (feature) {
      case "wifi":
        return "Free WiFi";
      case "security":
        return "24/7 Security";
      case "payment":
        return "Digital Payment";
      case "ev-charging":
        return "EV Charging";
      case "covered":
        return "Covered Parking";
      case "valet":
        return "Valet Service";
      default:
        return feature;
    }
  };

  const availabilityPercentage =
    (parking.availableSpots / parking.totalSpots) * 100;

  const getNeonColorScheme = () => {
    if (availabilityPercentage > 70) {
      return {
        bg: "from-neon-green to-neon-cyan",
        accent: "bg-neon-green/20 text-neon-green border border-neon-green/50",
        progress: "bg-linear-to-r from-neon-green to-neon-cyan",
        icon: "text-neon-green",
        badge: "neon-glow-green",
        price: "text-neon-green",
      };
    } else if (availabilityPercentage > 30) {
      return {
        bg: "from-neon-blue to-neon-purple",
        accent: "bg-neon-blue/20 text-neon-blue border border-neon-blue/50",
        progress: "bg-linear-to-r from-neon-blue to-neon-purple",
        icon: "text-neon-blue",
        badge: "neon-glow-blue",
        price: "text-neon-cyan",
      };
    } else {
      return {
        bg: "from-neon-pink to-neon-orange",
        accent: "bg-neon-pink/20 text-neon-pink border border-neon-pink/50",
        progress: "bg-linear-to-r from-neon-pink to-neon-orange",
        icon: "text-neon-pink",
        badge: "neon-glow-pink",
        price: "text-neon-orange",
      };
    }
  };

  const colors = getNeonColorScheme();

  const neonIcons = [
    { icon: <Car className="h-8 w-8" />, color: "text-neon-green" },
    { icon: <ParkingCircle className="h-8 w-8" />, color: "text-neon-cyan" },
    { icon: <Shield className="h-8 w-8" />, color: "text-neon-blue" },
    { icon: <Zap className="h-8 w-8" />, color: "text-neon-purple" },
    { icon: <Camera className="h-8 w-8" />, color: "text-neon-pink" },
    { icon: <CreditCard className="h-8 w-8" />, color: "text-neon-orange" },
  ];

  const [parkingIcon] = useState(
    () => neonIcons[Math.floor(Math.random() * neonIcons.length)]
  );

  return (
    <div
      onClick={() => onCardClick(parking)}
      className="group bg-black rounded-2xl border-2 border-neon-purple/30 hover:border-neon-cyan transition-all duration-500 cursor-pointer overflow-hidden shadow-lg hover:shadow-glow transform hover:scale-105 hover:rotate-1"
    >
      {/* Neon Header */}
      <div className={cn("h-32 relative overflow-hidden bg-linear-to-br", colors.bg)}>
        <div className="absolute inset-0 opacity-10">
          <div className="absolute top-0 left-0 w-32 h-32 bg-neon-cyan rounded-full -translate-x-16 -translate-y-16 animate-pulse"></div>
          <div
            className="absolute bottom-0 right-0 w-24 h-24 bg-neon-pink rounded-full translate-x-12 translate-y-12 animate-pulse"
            style={{ animationDelay: "1s" }}
          ></div>
          <div
            className="absolute top-1/2 left-1/2 w-20 h-20 bg-neon-purple rounded-full -translate-x-10 -translate-y-10 animate-pulse"
            style={{ animationDelay: "2s" }}
          ></div>
        </div>

        {/* Floating dots */}
        <div className="absolute inset-0">
          {[...Array(5)].map((_, i) => (
            <div
              key={i}
              className={cn(
                "absolute w-2 h-2 rounded-full animate-float",
                i % 3 === 0
                  ? "bg-neon-green"
                  : i % 3 === 1
                    ? "bg-neon-pink"
                    : "bg-neon-cyan"
              )}
              style={{
                left: `${15 + i * 18}%`,
                top: `${25 + (i % 2) * 40}%`,
                animationDelay: `${i * 0.7}s`,
                animationDuration: `${4 + i * 0.5}s`,
              }}
            />
          ))}
        </div>

        {/* Header Content */}
        <div className="relative z-10 p-4 h-full flex items-center justify-between">
          <div className="flex items-center space-x-3">
            <div
              className={cn(
                "p-3 rounded-2xl bg-black/40 backdrop-blur-lg border border-white/10",
                "transform group-hover:scale-110 group-hover:rotate-12 transition-all duration-500",
                parkingIcon.color
              )}
            >
              {parkingIcon.icon}
            </div>
            <div>
              <h3 className="text-white font-bold text-lg line-clamp-1 neon-text-glow">
                {parking.name}
              </h3>
              <div className="flex items-center space-x-2 mt-1">
                <div className="flex items-center space-x-1 text-neon-yellow">
                  <Star className="h-3 w-3 fill-current" />
                  <span className="text-sm font-semibold">
                    {parking.rating}
                  </span>
                </div>
                <div className="text-neon-blue text-sm">•</div>
                <div className="text-neon-cyan text-sm font-medium">
                  {parking.distance.toFixed(1)} km
                </div>
              </div>
            </div>
          </div>

          {/* Neon Badge */}
          <div
            className={cn(
              "px-4 py-2 rounded-full font-bold text-sm backdrop-blur-lg border-2",
              colors.accent,
              colors.badge,
              "transform group-hover:scale-110 group-hover:animate-pulse transition-all duration-300"
            )}
          >
            🅿️ {parking.availableSpots} spots
          </div>
        </div>
      </div>

      {/* Body */}
      <div className="p-5 bg-linear-to-b from-gray-900 to-black">
        <div className="flex items-center text-neon-blue mb-4 group-hover:text-neon-cyan transition-colors duration-300">
          <MapPin className="h-5 w-5 mr-3 shrink-0 text-neon-pink" />
          <span className="text-sm font-medium line-clamp-2">
            {parking.address}
          </span>
        </div>

        {/* Price & Capacity */}
        <div className="flex items-center justify-between mb-5">
          <div className="flex items-center space-x-4">
            <div className="flex items-center text-neon-purple">
              <Car className="h-5 w-5 mr-2 text-neon-cyan" />
              <span className="text-sm font-semibold">
                {parking.totalSpots} total
              </span>
            </div>
            <div className="w-px h-6 bg-linear-to-b from-neon-purple to-neon-pink"></div>
            <div
              className={cn(
                "text-xl font-extrabold",
                colors.price,
                "neon-text-glow group-hover:scale-110 transition-transform duration-300"
              )}
            >
              ${parking.pricePerHour}/hr
            </div>
          </div>
        </div>

        {/* Progress Bar */}
        <div className="mb-5">
          <div className="flex justify-between text-sm font-semibold mb-3">
            <span className="text-neon-blue">Available spots</span>
            <span
              className={cn(
                availabilityPercentage > 70
                  ? "text-neon-green"
                  : availabilityPercentage > 30
                    ? "text-neon-cyan"
                    : "text-neon-pink"
              )}
            >
              {Math.round(availabilityPercentage)}% available
            </span>
          </div>

          <div className="w-full bg-gray-800 rounded-full h-3 overflow-hidden border border-gray-700">
            <div
              className={cn(
                "h-3 rounded-full transition-all duration-1000 ease-out",
                colors.progress,
                "group-hover:animate-pulse group-hover:shadow-glow"
              )}
              style={{ width: `${availabilityPercentage}%` }}
            ></div>
          </div>
        </div>

        {/* Features */}
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2 flex-wrap">
            {parking.features.slice(0, 4).map((feature, index) => {
              const featureColors = [
                "bg-neon-green/20 text-neon-green border-neon-green/50",
                "bg-neon-cyan/20 text-neon-cyan border-neon-cyan/50",
                "bg-neon-blue/20 text-neon-blue border-neon-blue/50",
                "bg-neon-purple/20 text-neon-purple border-neon-purple/50",
                "bg-neon-pink/20 text-neon-pink border-neon-pink/50",
              ];

              return (
                <div
                  key={index}
                  className={cn(
                    "p-2 rounded-xl border transition-all duration-300 backdrop-blur-sm",
                    featureColors[index % featureColors.length],
                    "group-hover:transform group-hover:scale-110 group-hover:-translate-y-1 group-hover:shadow-glow"
                  )}
                  title={getFeatureName(feature)}
                >
                  <div className="flex items-center gap-1">
                    {getFeatureIcon(feature)}
                    <span className="text-xs font-bold hidden sm:inline">
                      {getFeatureName(feature).split(" ")[0]}
                    </span>
                  </div>
                </div>
              );
            })}

            {parking.features.length > 4 && (
              <div className="text-xs font-bold text-neon-orange px-3 py-2 bg-neon-orange/20 border border-neon-orange/50 rounded-xl">
                +{parking.features.length - 4}
              </div>
            )}
          </div>
        </div>

        {/* Book Button */}
        <button
          className="w-full mt-4 py-3 bg-linear-to-r from-neon-purple to-neon-pink text-black font-bold rounded-xl hover:scale-105 transition-transform duration-300 shadow-glow-purple group-hover:animate-pulse"
          onClick={(e) => {
            e.stopPropagation();
            onCardClick(parking);
          }}
        >
          🚗 Book Now
        </button>
      </div>

      {/* Border Glow */}
      <div
        className={cn(
          "absolute inset-0 rounded-2xl border-2 pointer-events-none opacity-0 group-hover:opacity-100 transition-opacity duration-500",
          availabilityPercentage > 70
            ? "border-neon-green"
            : availabilityPercentage > 30
              ? "border-neon-cyan"
              : "border-neon-pink"
        )}
      ></div>
    </div>
  );
}
