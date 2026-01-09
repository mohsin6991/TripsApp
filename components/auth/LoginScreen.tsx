import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Phone, ArrowRight } from 'lucide-react';
import { Button } from '../ui/Button';

export const LoginScreen: React.FC = () => {
  const [phoneNumber, setPhoneNumber] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const navigate = useNavigate();

  const handleSendOtp = (e: React.FormEvent) => {
    e.preventDefault();
    if (phoneNumber.length < 9) return;
    
    setIsLoading(true);
    // Simulate API call
    setTimeout(() => {
      setIsLoading(false);
      navigate('/otp', { state: { phoneNumber: `+966${phoneNumber}` } });
    }, 1000);
  };

  return (
    <div className="flex flex-col min-h-screen bg-background">
      {/* Decorative Header */}
      <div className="h-48 bg-primary rounded-b-[40px] relative overflow-hidden shrink-0">
        <div className="absolute top-0 left-0 w-full h-full opacity-10">
          <svg className="w-full h-full" viewBox="0 0 100 100" preserveAspectRatio="none">
            <path d="M0 100 C 20 0 50 0 100 100 Z" fill="white" />
          </svg>
        </div>
        <div className="flex flex-col items-center justify-center h-full text-white pt-8">
          <h1 className="text-3xl font-bold tracking-tight">RouteSync</h1>
          <p className="mt-2 text-white/80">Ride Your Way</p>
        </div>
      </div>

      <div className="flex-1 flex flex-col px-6 pt-12 max-w-md mx-auto w-full">
        <div className="mb-8">
          <h2 className="text-2xl font-bold text-gray-900 mb-2">Welcome Rider</h2>
          <p className="text-gray-500">Enter your mobile number to create an account or log in.</p>
        </div>

        <form onSubmit={handleSendOtp} className="space-y-6">
          <div className="space-y-2">
            <label htmlFor="phone" className="block text-sm font-medium text-gray-700">
              Mobile Number
            </label>
            <div className="relative flex rounded-lg shadow-sm ring-1 ring-gray-300 focus-within:ring-2 focus-within:ring-primary transition-all">
              <div className="flex items-center pl-4 pr-3 border-r border-gray-200 bg-gray-50 rounded-l-lg">
                <span className="text-gray-500 font-medium select-none text-lg">🇸🇦 +966</span>
              </div>
              <input
                type="tel"
                id="phone"
                className="block w-full border-0 bg-transparent py-4 pl-3 text-gray-900 placeholder:text-gray-400 focus:ring-0 text-lg tracking-wide"
                placeholder="5X XXX XXXX"
                value={phoneNumber}
                onChange={(e) => {
                  const val = e.target.value.replace(/\D/g, '');
                  if (val.length <= 9) setPhoneNumber(val);
                }}
                autoFocus
              />
              <div className="absolute inset-y-0 right-0 flex items-center pr-3 pointer-events-none text-gray-400">
                <Phone className="h-5 w-5" />
              </div>
            </div>
            <p className="text-xs text-gray-500 mt-1">
              We'll send you a 4-digit code to verify your number.
            </p>
          </div>

          <div className="pt-4">
            <Button 
              type="submit" 
              fullWidth 
              disabled={phoneNumber.length < 9}
              isLoading={isLoading}
            >
              Send OTP <ArrowRight className="ml-2 h-4 w-4" />
            </Button>
          </div>
        </form>

        <div className="mt-auto mb-8 text-center">
          <p className="text-xs text-gray-400">
            By continuing, you agree to our Terms of Service and Privacy Policy.
          </p>
        </div>
      </div>
    </div>
  );
};