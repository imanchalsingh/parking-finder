import { Car } from "lucide-react";

export function Header() {
  return (
    <header className="sticky top-0 z-50 backdrop-blur-md bg-black/70 border-b border-neon-purple/30 shadow-glow">
      <div className="max-w-7xl mx-auto px-5 sm:px-6 lg:px-10">
        <div className="flex justify-between items-center h-16">
          {/* Logo */}
          <div className="flex items-center space-x-3 group cursor-pointer">
            <div className="p-2 rounded-xl bg-neon-green/20 group-hover:bg-neon-green/30 transition border border-neon-green/50">
              <Car className="h-6 w-6 text-neon-green group-hover:scale-110 transition" />
            </div>
            <h1 className="text-2xl font-bold tracking-tight text-neon-green group-hover:text-neon-cyan transition neon-text">
              ParkFinder
            </h1>
          </div>
        </div>
      </div>
    </header>
  );
}
