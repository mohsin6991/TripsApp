import React from 'react';
import { useNavigate } from 'react-router-dom';
import { ArrowLeft, Clock, CalendarDays, Check, RefreshCw } from 'lucide-react';
import { Button } from '../ui/Button';
import { useContract } from '../../context/ContractContext';
import { DayOfWeek, ContractDuration } from '../../types';

const DAYS: { id: DayOfWeek; label: string }[] = [
  { id: 'Sun', label: 'S' },
  { id: 'Mon', label: 'M' },
  { id: 'Tue', label: 'T' },
  { id: 'Wed', label: 'W' },
  { id: 'Thu', label: 'T' },
  { id: 'Fri', label: 'F' },
  { id: 'Sat', label: 'S' },
];

const DURATIONS: { id: ContractDuration; label: string; desc: string }[] = [
  { id: '1_month', label: '1 Month', desc: 'Flexible' },
  { id: '3_months', label: '3 Months', desc: 'Popular' },
  { id: '1_semester', label: '1 Semester', desc: 'Best Value' },
];

export const SchedulerScreen: React.FC = () => {
  const navigate = useNavigate();
  const { contract, updateContract, toggleDay } = useContract();

  const handleReview = () => {
    navigate('/review');
  };

  return (
    <div className="flex flex-col min-h-screen bg-gray-50">
      {/* Header */}
      <div className="bg-white p-4 shadow-sm flex items-center sticky top-0 z-10">
        <button 
          onClick={() => navigate(-1)} 
          className="mr-4 p-2 -ml-2 rounded-full hover:bg-gray-100 text-gray-600 transition-colors"
        >
          <ArrowLeft className="w-6 h-6" />
        </button>
        <div>
          <h1 className="text-xl font-bold text-gray-900">Schedule Rides</h1>
          <p className="text-xs text-gray-500">Configure your recurring plan</p>
        </div>
      </div>

      <div className="flex-1 overflow-y-auto p-6 space-y-8 pb-24">
        
        {/* Weekdays Selection */}
        <section>
          <div className="flex items-center mb-4">
            <CalendarDays className="w-5 h-5 text-primary mr-2" />
            <h2 className="text-lg font-bold text-gray-900">Select Days</h2>
          </div>
          <div className="flex justify-between items-center bg-white p-4 rounded-xl shadow-sm">
            {DAYS.map((day) => {
              const isSelected = contract.selectedDays.includes(day.id);
              return (
                <button
                  key={day.id}
                  onClick={() => toggleDay(day.id)}
                  className={`w-10 h-10 rounded-full flex items-center justify-center text-sm font-bold transition-all duration-200 ${
                    isSelected 
                      ? 'bg-primary text-white shadow-md scale-110' 
                      : 'bg-gray-100 text-gray-400 hover:bg-gray-200'
                  }`}
                >
                  {day.label}
                </button>
              );
            })}
          </div>
          <p className="text-xs text-gray-400 mt-2 px-1">
            Standard work week starts on Sunday in KSA.
          </p>
        </section>

        {/* Time Selection */}
        <section>
          <div className="flex items-center mb-4">
            <Clock className="w-5 h-5 text-primary mr-2" />
            <h2 className="text-lg font-bold text-gray-900">Pickup Times</h2>
          </div>
          
          <div className="bg-white rounded-xl shadow-sm divide-y divide-gray-100">
            {/* Morning Trip */}
            <div className="p-4">
              <label className="block text-sm font-medium text-gray-600 mb-2">Morning Pickup</label>
              <div className="relative">
                <input
                  type="time"
                  value={contract.morningTime}
                  onChange={(e) => updateContract({ morningTime: e.target.value })}
                  className="block w-full rounded-lg border-gray-200 bg-gray-50 p-3 text-lg font-semibold focus:border-primary focus:ring-primary transition-colors"
                />
              </div>
            </div>

            {/* Return Trip Toggle */}
            <div className="p-4">
              <div className="flex items-center justify-between mb-4">
                <div className="flex items-center">
                  <RefreshCw className="w-4 h-4 text-gray-400 mr-2" />
                  <span className="text-sm font-medium text-gray-900">Include Return Trip</span>
                </div>
                <button
                  onClick={() => updateContract({ hasReturnTrip: !contract.hasReturnTrip })}
                  className={`relative inline-flex h-6 w-11 items-center rounded-full transition-colors focus:outline-none focus:ring-2 focus:ring-primary focus:ring-offset-2 ${
                    contract.hasReturnTrip ? 'bg-primary' : 'bg-gray-200'
                  }`}
                >
                  <span
                    className={`${
                      contract.hasReturnTrip ? 'translate-x-6' : 'translate-x-1'
                    } inline-block h-4 w-4 transform rounded-full bg-white transition-transform`}
                  />
                </button>
              </div>

              {contract.hasReturnTrip && (
                <div className="animate-in slide-in-from-top-2 duration-200">
                  <label className="block text-sm font-medium text-gray-600 mb-2">Return Pickup</label>
                  <input
                    type="time"
                    value={contract.returnTime}
                    onChange={(e) => updateContract({ returnTime: e.target.value })}
                    className="block w-full rounded-lg border-gray-200 bg-gray-50 p-3 text-lg font-semibold focus:border-primary focus:ring-primary transition-colors"
                  />
                </div>
              )}
            </div>
          </div>
        </section>

        {/* Duration Selection */}
        <section>
          <h2 className="text-lg font-bold text-gray-900 mb-4">Contract Duration</h2>
          <div className="grid grid-cols-1 gap-3">
            {DURATIONS.map((dur) => {
              const isSelected = contract.duration === dur.id;
              return (
                <div 
                  key={dur.id}
                  onClick={() => updateContract({ duration: dur.id })}
                  className={`relative flex items-center p-4 cursor-pointer rounded-xl border-2 transition-all duration-200 ${
                    isSelected 
                      ? 'border-primary bg-primary/5 shadow-sm' 
                      : 'border-transparent bg-white shadow-sm hover:border-gray-200'
                  }`}
                >
                  <div className={`flex-1`}>
                    <p className={`font-bold ${isSelected ? 'text-primary' : 'text-gray-900'}`}>
                      {dur.label}
                    </p>
                    <p className="text-xs text-gray-500">{dur.desc}</p>
                  </div>
                  {isSelected && (
                    <div className="h-6 w-6 bg-primary rounded-full flex items-center justify-center">
                      <Check className="w-4 h-4 text-white" />
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </section>
      </div>

      {/* Footer Actions */}
      <div className="fixed bottom-0 left-0 right-0 bg-white p-4 border-t border-gray-100 shadow-[0_-4px_20px_rgba(0,0,0,0.05)]">
        <div className="max-w-md mx-auto w-full flex justify-between items-center mb-4 text-sm">
          <span className="text-gray-500">
            {contract.selectedDays.length} days/week • {DURATIONS.find(d => d.id === contract.duration)?.label}
          </span>
        </div>
        <Button 
          fullWidth 
          onClick={handleReview}
          disabled={contract.selectedDays.length === 0}
        >
          Review Contract
        </Button>
      </div>
    </div>
  );
};