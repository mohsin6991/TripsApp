import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { MapContainer, TileLayer, useMapEvents } from 'react-leaflet';
import { ArrowLeft, MapPin, Navigation } from 'lucide-react';
import { Button } from '../ui/Button';
import { Location } from '../../types';
import { useContract } from '../../context/ContractContext';

// Initial center (Riyadh)
const DEFAULT_CENTER = { lat: 24.7136, lng: 46.6753 };

const MapEvents = ({ onMoveEnd }: { onMoveEnd: (lat: number, lng: number) => void }) => {
  const map = useMapEvents({
    moveend: () => {
      const center = map.getCenter();
      onMoveEnd(center.lat, center.lng);
    },
  });
  return null;
};

// Mock function to simulate reverse geocoding
const getMockAddress = (lat: number, lng: number) => {
  const streets = ['King Fahd Road', 'Olaya Street', 'Takhassusi Street', 'Northern Ring Road', 'Makkah Road'];
  const districts = ['Al Olaya', 'Al Malqa', 'Al Nakheel', 'Al Yasmin', 'Al Sulaimaniyah'];
  const street = streets[Math.floor((lat * 1000) % streets.length)];
  const district = districts[Math.floor((lng * 1000) % districts.length)];
  const number = Math.floor((lat + lng) * 10000) % 200 + 1;
  return `${number} ${street}, ${district}, Riyadh`;
};

export const LocationPickerScreen: React.FC = () => {
  const navigate = useNavigate();
  const { updateContract } = useContract();
  const [step, setStep] = useState<'pickup' | 'dropoff'>('pickup');
  const [center, setCenter] = useState(DEFAULT_CENTER);
  const [address, setAddress] = useState<string>('Loading address...');
  const [isAddressLoading, setIsAddressLoading] = useState(false);

  // Address lookup simulation
  useEffect(() => {
    setIsAddressLoading(true);
    const timer = setTimeout(() => {
      setAddress(getMockAddress(center.lat, center.lng));
      setIsAddressLoading(false);
    }, 600); // Debounce simulation
    return () => clearTimeout(timer);
  }, [center]);

  const handleConfirm = () => {
    const location: Location = { ...center, address };
    
    if (step === 'pickup') {
      updateContract({ pickup: location });
      setStep('dropoff');
      // Slightly offset center for next step to show interaction
      setCenter({ lat: center.lat + 0.005, lng: center.lng + 0.005 });
    } else {
      updateContract({ dropoff: location });
      // Navigate to scheduler
      navigate('/scheduler');
    }
  };

  return (
    <div className="relative flex flex-col h-screen bg-gray-100">
      {/* Map Container */}
      <div className="absolute inset-0 z-0">
        <MapContainer 
          center={[DEFAULT_CENTER.lat, DEFAULT_CENTER.lng]} 
          zoom={13} 
          zoomControl={false}
          className="h-full w-full"
        >
          <TileLayer
            attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'
            url="https://{s}.basemaps.cartocdn.com/rastertiles/voyager/{z}/{x}/{y}{r}.png"
          />
          <MapEvents onMoveEnd={(lat, lng) => setCenter({ lat, lng })} />
        </MapContainer>
      </div>

      {/* Top Bar */}
      <div className="absolute top-0 left-0 right-0 z-10 p-4">
        <button 
          onClick={() => step === 'dropoff' ? setStep('pickup') : navigate(-1)} 
          className="bg-white p-2 rounded-full shadow-lg text-gray-700 hover:text-primary transition-colors"
        >
          <ArrowLeft className="w-6 h-6" />
        </button>
      </div>

      {/* Center Pin */}
      <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 z-10 pointer-events-none -mt-4">
        <div className="relative">
          <MapPin 
            className={`w-10 h-10 ${step === 'pickup' ? 'text-primary' : 'text-success'} drop-shadow-lg`} 
            fill="currentColor" 
          />
          <div className="absolute -bottom-1 left-1/2 transform -translate-x-1/2 w-2 h-1 bg-black/30 rounded-full blur-[1px]"></div>
        </div>
      </div>

      {/* Bottom Panel */}
      <div className="absolute bottom-0 left-0 right-0 z-20 bg-white rounded-t-3xl shadow-[0_-4px_20px_rgba(0,0,0,0.1)] p-6 animate-in slide-in-from-bottom-4 duration-300">
        {/* Toggle Segment */}
        <div className="flex bg-gray-100 p-1 rounded-xl mb-6">
          <button 
            className={`flex-1 py-2 text-sm font-bold rounded-lg transition-all ${step === 'pickup' ? 'bg-white text-primary shadow-sm' : 'text-gray-500 hover:text-gray-700'}`}
            onClick={() => setStep('pickup')}
          >
            Pickup
          </button>
          <button 
            className={`flex-1 py-2 text-sm font-bold rounded-lg transition-all ${step === 'dropoff' ? 'bg-white text-success shadow-sm' : 'text-gray-500 hover:text-gray-700'}`}
            onClick={() => setStep('dropoff')}
          >
            Drop-off
          </button>
        </div>

        {/* Address Display */}
        <div className="flex items-start space-x-3 mb-6">
          <div className={`mt-1 p-2 rounded-full ${step === 'pickup' ? 'bg-primary/10 text-primary' : 'bg-success/10 text-success'}`}>
            <Navigation className="w-5 h-5" />
          </div>
          <div className="flex-1">
            <h3 className="text-xs font-semibold text-gray-500 uppercase tracking-wider mb-1">
              {step === 'pickup' ? 'Pickup Location' : 'Drop-off Location'}
            </h3>
            {isAddressLoading ? (
              <div className="h-6 bg-gray-200 rounded animate-pulse w-3/4"></div>
            ) : (
              <p className="text-lg font-medium text-gray-900 leading-snug">{address}</p>
            )}
          </div>
        </div>

        {/* Action Button */}
        <Button 
          fullWidth 
          onClick={handleConfirm}
          className={step === 'dropoff' ? '!bg-success focus:!ring-success' : ''}
          disabled={isAddressLoading}
        >
          {step === 'pickup' ? 'Confirm Pickup' : 'Confirm Drop-off'}
        </Button>
      </div>
    </div>
  );
};