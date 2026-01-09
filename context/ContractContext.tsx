import React, { createContext, useContext, useState, ReactNode } from 'react';
import { ContractDetails, DayOfWeek, ContractDuration } from '../types';

interface ContractContextType {
  contract: ContractDetails;
  updateContract: (updates: Partial<ContractDetails>) => void;
  toggleDay: (day: DayOfWeek) => void;
}

const defaultContract: ContractDetails = {
  pickup: null,
  dropoff: null,
  selectedDays: ['Sun', 'Mon', 'Tue', 'Wed', 'Thu'],
  morningTime: '07:30',
  hasReturnTrip: false,
  returnTime: '16:00',
  duration: '1_month',
};

const ContractContext = createContext<ContractContextType | undefined>(undefined);

export const ContractProvider: React.FC<{ children: ReactNode }> = ({ children }) => {
  const [contract, setContract] = useState<ContractDetails>(defaultContract);

  const updateContract = (updates: Partial<ContractDetails>) => {
    setContract(prev => ({ ...prev, ...updates }));
  };

  const toggleDay = (day: DayOfWeek) => {
    setContract(prev => {
      const isSelected = prev.selectedDays.includes(day);
      const newDays = isSelected
        ? prev.selectedDays.filter(d => d !== day)
        : [...prev.selectedDays, day];
      
      // Sort days for consistency if needed, though mostly visual
      const dayOrder: DayOfWeek[] = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'];
      newDays.sort((a, b) => dayOrder.indexOf(a) - dayOrder.indexOf(b));

      return { ...prev, selectedDays: newDays };
    });
  };

  return (
    <ContractContext.Provider value={{ contract, updateContract, toggleDay }}>
      {children}
    </ContractContext.Provider>
  );
};

export const useContract = () => {
  const context = useContext(ContractContext);
  if (context === undefined) {
    throw new Error('useContract must be used within a ContractProvider');
  }
  return context;
};