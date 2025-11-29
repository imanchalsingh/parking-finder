"use client";

import React from "react";
import { motion } from "framer-motion";
import {
  Car,
  MapPin,
  Star,
  Zap,
  Shield,
  Clock,
  DollarSign,
} from "lucide-react";

const FloatingNeonIcons = () => {
  const icons = [
    { icon: <Car className="h-8 w-8" />, color: "text-neon-green", delay: 0 },
    {
      icon: <MapPin className="h-8 w-8" />,
      color: "text-neon-pink",
      delay: 0.5,
    },
    { icon: <Star className="h-8 w-8" />, color: "text-neon-cyan", delay: 1 },
    { icon: <Zap className="h-8 w-8" />, color: "text-neon-blue", delay: 1.5 },
    {
      icon: <Shield className="h-8 w-8" />,
      color: "text-neon-purple",
      delay: 2,
    },
    {
      icon: <Clock className="h-8 w-8" />,
      color: "text-neon-yellow",
      delay: 2.5,
    },
    {
      icon: <DollarSign className="h-8 w-8" />,
      color: "text-neon-orange",
      delay: 3,
    },
  ];

  return (
    <>
      {icons.map((item, index) => (
        <motion.div
          key={index}
          className={`absolute ${item.color} neon-icon`}
          initial={{ opacity: 0, scale: 0 }}
          animate={{
            opacity: [0.3, 1, 0.3],
            scale: [0.8, 1.2, 0.8],
            y: [0, -20, 0],
          }}
          transition={{
            duration: 4,
            delay: item.delay,
            repeat: Infinity,
            repeatType: "reverse",
          }}
          style={{
            left: `${15 + index * 12}%`,
            top: `${20 + (index % 3) * 25}%`,
          }}
        >
          {item.icon}
        </motion.div>
      ))}
    </>
  );
};

const StatsSection = () => {
  const stats = [
    { number: "10K+", label: "Parking Spots", color: "text-neon-green" },
    { number: "50+", label: "Cities", color: "text-neon-cyan" },
    { number: "24/7", label: "Availability", color: "text-neon-pink" },
    { number: "4.8★", label: "Rating", color: "text-neon-yellow" },
  ];

  return (
    <div className="grid grid-cols-2 md:grid-cols-4 gap-6 mb-12">
      {stats.map((stat, index) => (
        <motion.div
          key={index}
          className="text-center p-6 rounded-2xl border-2 border-neon-purple/30 bg-black/40 backdrop-blur-sm"
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.8 + index * 0.1 }}
        >
          <div
            className={`text-3xl md:text-4xl font-bold ${stat.color} mb-2 neon-text`}
          >
            {stat.number}
          </div>
          <div className="text-neon-blue text-sm font-medium">{stat.label}</div>
        </motion.div>
      ))}
    </div>
  );
};

function HomePage() {
  return (
    <section className="relative h-screen flex items-center justify-center px-4 sm:px-6 lg:px-8 py-20 overflow-hidden">
      {/* Animated linear Background */}
      <div className="absolute inset-0 bg-linear-to-br from-black via-purple-900/20 to-black"></div>

      {/* Animated Grid Pattern */}
      <div className="absolute inset-0 bg-[linear-linear(rgba(255,255,255,0.02)_1px,transparent_1px),linear-linear(90deg,rgba(255,255,255,0.02)_1px,transparent_1px)] bg-size-[64px_64px] mask-[radial-linear(ellipse_80%_50%_at_50%_50%,black,transparent)]"></div>

      {/* Floating Neon Icons */}
      <FloatingNeonIcons />

      <div className="relative z-10 text-center max-w-6xl mx-auto">
        {/* Main Heading */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="mb-8"
        >
          <h1 className="text-5xl sm:text-6xl md:text-7xl lg:text-8xl font-black leading-tight mb-6">
            <span className="bg-linear-to-r from-green-400 via-cyan-300 to-pink-400 bg-clip-text text-transparent drop-shadow-[0_0_15px_rgba(0,255,180,0.8)]">
              PARK
            </span>
            <br />
            <span className="bg-linear-to-r from-purple-400 via-pink-400 to-orange-300 bg-clip-text text-transparent drop-shadow-[0_0_15px_rgba(255,0,255,0.8)]">
              FINDER
            </span>
          </h1>

          <motion.p
            className="text-xl sm:text-2xl md:text-3xl text-neon-blue mb-8 font-light max-w-3xl mx-auto leading-relaxed"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.4 }}
          >
            Discover{" "}
            <span className="text-neon-green font-semibold">
              premium parking
            </span>{" "}
            in seconds with our{" "}
            <span className="text-neon-cyan font-semibold">neon-powered</span>{" "}
            platform
          </motion.p>
        </motion.div>

        {/* Stats Section */}
        <StatsSection />
        {/* Feature Tags */}
        <motion.div
          className="flex flex-wrap justify-center gap-3 mt-12"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1.4 }}
        >
          {[
            "⚡ Instant Booking",
            "🔒 Secure Payments",
            "📱 Mobile App",
            "🎯 Smart Search",
            "💰 Best Prices",
            "🌟 Premium Spots",
          ].map((tag, index) => (
            <span
              key={index}
              className="px-4 py-2 bg-black/40 border border-neon-blue/30 text-neon-blue rounded-full text-sm font-medium backdrop-blur-sm"
            >
              {tag}
            </span>
          ))}
        </motion.div>
      </div>

      {/* Bottom linear */}
      <div className="absolute bottom-0 left-0 right-0 h-32 bg-linear-to-t from-black to-transparent"></div>
    </section>
  );
}

export default HomePage;
