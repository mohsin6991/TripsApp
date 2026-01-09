export interface User {
  id: string;
  fullName: string;
  phoneNumber: string;
  isVerified: boolean;
}

export interface AuthState {
  phoneNumber: string;
  otpSent: boolean;
}

export interface Location {
  lat: number;
  lng: number;
  address: string;
}

export interface RideRequest {
  pickup: Location | null;
  dropoff: Location | null;
}

export type DayOfWeek = 'Sun' | 'Mon' | 'Tue' | 'Wed' | 'Thu' | 'Fri' | 'Sat';

export type ContractDuration = '1_month' | '3_months' | '1_semester';

export interface ContractDetails {
  pickup: Location | null;
  dropoff: Location | null;
  selectedDays: DayOfWeek[];
  morningTime: string;
  hasReturnTrip: boolean;
  returnTime: string;
  duration: ContractDuration;
}

export interface Driver {
  id: string;
  name: string;
  rating: number;
  carModel: string;
  plateNumber: string;
  imageUrl?: string;
}

export interface ActiveContract {
  id: string;
  driver: Driver;
  pickupLocation: string;
  dropoffLocation: string;
  status: 'active' | 'pending' | 'completed';
  nextPickup: string; // ISO date string
}