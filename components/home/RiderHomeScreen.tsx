import React, { useState } from 'react';
import { Home, List, User, MapPin, Star, Phone } from 'lucide-react';
import { TripCard } from './TripCard';
import { ActiveContract } from '../../types';
import { Button } from '../ui/Button';

// Mock Data
const MOCK_CONTRACTS: ActiveContract[] = [
  {
    id: '1',
    driver: {
      id: 'd1',
      name: 'Ahmed Al-Faisal',
      rating: 4.8,
      carModel: 'Toyota Camry',
      plateNumber: 'KSA 1234',
    },
    pickupLocation: 'Al Malqa, Riyadh',
    dropoffLocation: 'King Saud University',
    status: 'active',
    nextPickup: '2023-10-25T07:30:00',
  },
  {
    id: '2',
    driver: {
      id: 'd2',
      name: 'Omar Khalil',
      rating: 4.9,
      carModel: 'Hyundai Sonata',
      plateNumber: 'KSA 5678',
    },
    pickupLocation: 'Gym (Fitness Time)',
    dropoffLocation: 'Home',
    status: 'active',
    nextPickup: '2023-10-25T18:00:00',
  }
];

export const RiderHomeScreen: React.FC = () => {
  const [activeTab, setActiveTab] = useState<'home' | 'trips' | 'profile'>('home');

  const renderContent = () => {
    switch (activeTab) {
      case 'home':
        return <HomeTab />;
      case 'trips':
        return <PlaceholderTab title="My Trips" icon={<List className="w-12 h-12 text-primary" />} />;
      case 'profile':
        return <PlaceholderTab title="Profile" icon={<User className="w-12 h-12 text-primary" />} />;
    }
  };

  return (
    <div className="flex flex-col h-screen bg-surface">
      {/* Main Content Area */}
      <div className="flex-1 overflow-y-auto pb-20">
        {renderContent()}
      </div>

      {/* Bottom Navigation */}
      <div className="fixed bottom-0 w-full bg-white border-t border-gray-200 pb-safe shadow-[0_-4px_20px_rgba(0,0,0,0.03)]">
        <div className="flex justify-around items-center h-16">
          <NavButton 
            active={activeTab === 'home'} 
            onClick={() => setActiveTab('home')} 
            icon={<Home className="w-6 h-6" />} 
            label="Home" 
          />
          <NavButton 
            active={activeTab === 'trips'} 
            onClick={() => setActiveTab('trips')} 
            icon={<List className="w-6 h-6" />} 
            label="My Trips" 
          />
          <NavButton 
            active={activeTab === 'profile'} 
            onClick={() => setActiveTab('profile')} 
            icon={<User className="w-6 h-6" />} 
            label="Profile" 
          />
        </div>
      </div>
    </div>
  );
};

const NavButton = ({ active, onClick, icon, label }: { active: boolean, onClick: () => void, icon: React.ReactNode, label: string }) => (
  <button 
    onClick={onClick}
    className={`flex flex-col items-center justify-center w-full h-full transition-colors ${active ? 'text-primary' : 'text-gray-400 hover:text-gray-600'}`}
  >
    <div className={`mb-1 transform transition-transform ${active ? 'scale-110' : ''}`}>
      {icon}
    </div>
    <span className="text-[10px] font-medium">{label}</span>
  </button>
);

const HomeTab: React.FC = () => {
  return (
    <div className="p-6 space-y-8">
      {/* Header */}
      <div className="flex justify-between items-center mt-4">
        <div>
          <h1 className="text-2xl font-bold text-gray-900">Good Morning,</h1>
          <p className="text-gray-500">Abdullah</p>
        </div>
        <div className="w-10 h-10 bg-gray-200 rounded-full border-2 border-white shadow-sm overflow-hidden">
          <img src={`https://api.dicebear.com/7.x/avataaars/svg?seed=Abdullah`} alt="Profile" className="w-full h-full" />
        </div>
      </div>

      {/* Next Trip Card */}
      <section>
        <TripCard 
          pickupTime={MOCK_CONTRACTS[0].nextPickup}
          pickupLocation={MOCK_CONTRACTS[0].pickupLocation}
          dropoffLocation={MOCK_CONTRACTS[0].dropoffLocation}
        />
      </section>

      {/* Active Contracts Slider */}
      <section>
        <div className="flex items-center justify-between mb-4">
          <h2 className="text-lg font-bold text-gray-900">Active Contracts</h2>
          <span className="text-xs font-bold text-primary cursor-pointer">View All</span>
        </div>
        
        {/* Horizontal Slider */}
        <div className="flex space-x-4 overflow-x-auto pb-4 -mx-6 px-6 scrollbar-hide">
          {MOCK_CONTRACTS.map(contract => (
            <div key={contract.id} className="min-w-[280px] bg-white rounded-xl p-4 shadow-sm border border-gray-100 flex flex-col">
              <div className="flex items-center mb-4">
                <div className="w-12 h-12 bg-gray-100 rounded-full mr-3 overflow-hidden">
                   <img src={`https://api.dicebear.com/7.x/avataaars/svg?seed=${contract.driver.id}`} alt="Driver" className="w-full h-full" />
                </div>
                <div>
                  <h3 className="font-bold text-gray-900">{contract.driver.name}</h3>
                  <div className="flex items-center text-xs text-gray-500">
                    <Star className="w-3 h-3 text-yellow-400 fill-current mr-1" />
                    {contract.driver.rating} • {contract.driver.carModel}
                  </div>
                </div>
              </div>
              
              <div className="space-y-2 mb-4 flex-1">
                <div className="flex items-center text-sm text-gray-600">
                  <MapPin className="w-4 h-4 text-gray-400 mr-2" />
                  <span className="truncate">{contract.pickupLocation}</span>
                </div>
                <div className="ml-6 border-l border-gray-200 h-2"></div>
                <div className="flex items-center text-sm text-gray-600">
                  <MapPin className="w-4 h-4 text-gray-400 mr-2" />
                  <span className="truncate">{contract.dropoffLocation}</span>
                </div>
              </div>

              <div className="mt-2">
                <Button 
                  variant={contract.id === '1' ? 'primary' : 'outline'} 
                  fullWidth 
                  className="py-2 text-sm h-10"
                >
                  {contract.id === '1' ? 'Live Track' : 'View Details'}
                </Button>
              </div>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
};

const PlaceholderTab: React.FC<{ title: string; icon: React.ReactNode }> = ({ title, icon }) => (
  <div className="flex flex-col items-center justify-center h-full p-6 text-center">
    <div className="mb-4 bg-primary/5 p-6 rounded-full">{icon}</div>
    <h2 className="text-xl font-bold text-gray-900 mb-2">{title}</h2>
    <p className="text-gray-500">This feature is coming soon in the next update.</p>
  </div>
);