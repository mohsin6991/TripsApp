import React, { useState, useEffect } from 'react';
import { Clock, MapPin, Navigation } from 'lucide-react';

interface TripCardProps {
  pickupTime: string; // ISO String or Time string
  pickupLocation: string;
  dropoffLocation: string;
}

export const TripCard: React.FC<TripCardProps> = ({ pickupTime, pickupLocation, dropoffLocation }) => {
  const [timeLeft, setTimeLeft] = useState('');

  useEffect(() => {
    // Simple mock countdown logic for demo purposes
    // In a real app, parse the ISO string relative to current time
    let seconds = 3600 * 2 + 1800; // Mock starts at 2h 30m

    const timer = setInterval(() => {
      seconds--;
      const h = Math.floor(seconds / 3600);
      const m = Math.floor((seconds % 3600) / 60);
      const s = seconds % 60;
      setTimeLeft(`${h}h ${m}m ${s}s`);
    }, 1000);

    return () => clearInterval(timer);
  }, []);

  return (
    <div className="bg-gradient-to-r from-primary to-[#283593] rounded-2xl p-5 text-white shadow-xl relative overflow-hidden">
      {/* Decorative Circle */}
      <div className="absolute -right-6 -top-6 w-24 h-24 bg-white/10 rounded-full blur-xl"></div>
      
      <div className="flex justify-between items-start mb-4">
        <div>
          <h3 className="text-sm font-medium text-white/80 mb-1">Next Pickup In</h3>
          <div className="text-2xl font-bold font-mono tracking-tight flex items-center">
            <Clock className="w-5 h-5 mr-2 animate-pulse" />
            {timeLeft || "Calculating..."}
          </div>
        </div>
        <div className="bg-white/20 px-2 py-1 rounded text-xs font-bold">
          CONFIRMED
        </div>
      </div>

      <div className="space-y-3 relative z-10">
        <div className="flex items-start">
          <div className="mt-1 w-2 h-2 rounded-full bg-white ring-2 ring-white/30 mr-3"></div>
          <p className="text-sm text-white/90 truncate w-64">{pickupLocation}</p>
        </div>
        
        {/* Connector Line */}
        <div className="absolute left-[3px] top-2 bottom-5 w-0.5 bg-white/30"></div>

        <div className="flex items-start">
          <div className="mt-1 w-2 h-2 rounded-full bg-emerald-400 ring-2 ring-emerald-400/30 mr-3"></div>
          <p className="text-sm text-white/90 truncate w-64">{dropoffLocation}</p>
        </div>
      </div>
    </div>
  );
};