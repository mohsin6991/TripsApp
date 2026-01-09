import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { ArrowLeft, MapPin, Calendar, Clock, CreditCard, CheckCircle2 } from 'lucide-react';
import { Button } from '../ui/Button';
import { useContract } from '../../context/ContractContext';
import { ApiService } from '../../services/api';

export const PricingReviewScreen: React.FC = () => {
  const navigate = useNavigate();
  const { contract } = useContract();
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [successId, setSuccessId] = useState<string | null>(null);

  // Pricing Logic
  const PRICE_PER_TRIP = 25; // SAR
  const tripsPerDay = contract.hasReturnTrip ? 2 : 1;
  const daysPerWeek = contract.selectedDays.length;
  const weeksPerMonth = 4;
  const totalTripsPerMonth = tripsPerDay * daysPerWeek * weeksPerMonth;
  const monthlyCost = totalTripsPerMonth * PRICE_PER_TRIP;
  
  // Duration Multiplier
  let durationMonths = 1;
  if (contract.duration === '3_months') durationMonths = 3;
  if (contract.duration === '1_semester') durationMonths = 4;
  
  const grandTotal = monthlyCost * durationMonths;

  const handleSubmit = async () => {
    setIsSubmitting(true);
    try {
      const response = await ApiService.createContract(contract);
      if (response.success) {
        setSuccessId(response.id || 'N/A');
      }
    } catch (error) {
      console.error('Submission failed', error);
      alert('Failed to submit request. Please try again.');
    } finally {
      setIsSubmitting(false);
    }
  };

  if (successId) {
    return (
      <div className="flex flex-col items-center justify-center min-h-screen bg-white p-6 text-center">
        <div className="w-20 h-20 bg-success/10 rounded-full flex items-center justify-center mb-6">
          <CheckCircle2 className="w-12 h-12 text-success" />
        </div>
        <h2 className="text-2xl font-bold text-gray-900 mb-2">Request Submitted!</h2>
        <p className="text-gray-500 mb-8">
          Your ride contract request has been successfully created. A driver will be assigned shortly.
        </p>
        <div className="bg-gray-50 rounded-lg p-4 mb-8 w-full max-w-sm">
          <p className="text-sm text-gray-500">Request ID</p>
          <p className="text-lg font-mono font-bold text-gray-900">{successId}</p>
        </div>
        <Button onClick={() => navigate('/home')} variant="primary" fullWidth>
          Go to Dashboard
        </Button>
      </div>
    );
  }

  return (
    <div className="flex flex-col min-h-screen bg-surface">
      {/* Header */}
      <div className="bg-white p-4 shadow-sm flex items-center sticky top-0 z-10">
        <button 
          onClick={() => navigate(-1)} 
          className="mr-4 p-2 -ml-2 rounded-full hover:bg-gray-100 text-gray-600 transition-colors"
        >
          <ArrowLeft className="w-6 h-6" />
        </button>
        <div>
          <h1 className="text-xl font-bold text-gray-900">Review Contract</h1>
          <p className="text-xs text-gray-500">Confirm details & pricing</p>
        </div>
      </div>

      <div className="flex-1 overflow-y-auto p-4 space-y-4 pb-24">
        
        {/* Route Card */}
        <div className="bg-white rounded-xl shadow-sm p-4">
          <h3 className="text-sm font-bold text-gray-400 uppercase tracking-wider mb-4 flex items-center">
            <MapPin className="w-4 h-4 mr-1" /> Route Details
          </h3>
          <div className="relative pl-4 border-l-2 border-gray-100 space-y-6">
            <div className="relative">
              <div className="absolute -left-[21px] top-1 w-3 h-3 bg-primary rounded-full ring-4 ring-white"></div>
              <p className="text-xs text-gray-400 mb-1">Pickup</p>
              <p className="text-sm font-medium text-gray-900">{contract.pickup?.address || 'Not Selected'}</p>
              <p className="text-xs text-primary font-semibold mt-1">{contract.morningTime}</p>
            </div>
            <div className="relative">
              <div className="absolute -left-[21px] top-1 w-3 h-3 bg-success rounded-full ring-4 ring-white"></div>
              <p className="text-xs text-gray-400 mb-1">Drop-off</p>
              <p className="text-sm font-medium text-gray-900">{contract.dropoff?.address || 'Not Selected'}</p>
              {contract.hasReturnTrip && (
                <p className="text-xs text-success font-semibold mt-1">Return at {contract.returnTime}</p>
              )}
            </div>
          </div>
        </div>

        {/* Schedule Summary */}
        <div className="bg-white rounded-xl shadow-sm p-4 flex justify-between items-center">
          <div>
            <h3 className="text-sm font-bold text-gray-400 uppercase tracking-wider mb-1 flex items-center">
              <Calendar className="w-4 h-4 mr-1" /> Days
            </h3>
            <p className="text-gray-900 font-medium">{contract.selectedDays.join(', ')}</p>
          </div>
          <div className="text-right">
             <h3 className="text-sm font-bold text-gray-400 uppercase tracking-wider mb-1 flex items-center justify-end">
              <Clock className="w-4 h-4 mr-1" /> Duration
            </h3>
            <p className="text-gray-900 font-medium capitalize">{contract.duration.replace('_', ' ')}</p>
          </div>
        </div>

        {/* Pricing Card */}
        <div className="bg-gradient-to-br from-primary to-[#283593] rounded-xl shadow-lg p-6 text-white">
          <div className="flex items-center mb-6">
            <div className="w-10 h-10 bg-white/20 rounded-full flex items-center justify-center mr-3">
              <CreditCard className="w-6 h-6 text-white" />
            </div>
            <div>
              <h2 className="text-lg font-bold">Estimated Cost</h2>
              <p className="text-white/70 text-sm">Monthly Subscription</p>
            </div>
          </div>

          <div className="space-y-3 mb-6">
            <div className="flex justify-between text-white/80 text-sm">
              <span>Trips per month</span>
              <span>{totalTripsPerMonth} trips</span>
            </div>
            <div className="flex justify-between text-white/80 text-sm">
              <span>Price per trip</span>
              <span>{PRICE_PER_TRIP} SAR</span>
            </div>
            <div className="h-px bg-white/20 my-2"></div>
            <div className="flex justify-between text-lg font-bold">
              <span>Monthly Total</span>
              <span>{monthlyCost.toLocaleString()} SAR</span>
            </div>
          </div>

          <div className="bg-black/20 rounded-lg p-3 text-center">
            <p className="text-xs text-white/80">Total for {durationMonths} month(s)</p>
            <p className="text-xl font-bold">{grandTotal.toLocaleString()} <span className="text-sm font-normal">SAR</span></p>
          </div>
        </div>

        <p className="text-xs text-center text-gray-400 px-4">
          By confirming, you agree to the payment terms. A hold will be placed on your card upon driver acceptance.
        </p>

      </div>

      {/* Footer Actions */}
      <div className="fixed bottom-0 left-0 right-0 bg-white p-4 border-t border-gray-100 shadow-[0_-4px_20px_rgba(0,0,0,0.05)]">
        <Button 
          fullWidth 
          onClick={handleSubmit}
          isLoading={isSubmitting}
        >
          Confirm & Post Request
        </Button>
      </div>
    </div>
  );
};