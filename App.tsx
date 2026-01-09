import React from 'react';
import { HashRouter, Routes, Route, Navigate } from 'react-router-dom';
import { LoginScreen } from './components/auth/LoginScreen';
import { OtpScreen } from './components/auth/OtpScreen';
import { LocationPickerScreen } from './components/location/LocationPickerScreen';
import { SchedulerScreen } from './components/scheduler/SchedulerScreen';
import { PricingReviewScreen } from './components/scheduling/PricingReviewScreen';
import { RiderHomeScreen } from './components/home/RiderHomeScreen';
import { ContractProvider } from './context/ContractContext';

const App: React.FC = () => {
  return (
    <ContractProvider>
      <HashRouter>
        <Routes>
          <Route path="/" element={<Navigate to="/login" replace />} />
          <Route path="/login" element={<LoginScreen />} />
          <Route path="/otp" element={<OtpScreen />} />
          <Route path="/location" element={<LocationPickerScreen />} />
          <Route path="/scheduler" element={<SchedulerScreen />} />
          <Route path="/review" element={<PricingReviewScreen />} />
          <Route path="/home" element={<RiderHomeScreen />} />
        </Routes>
      </HashRouter>
    </ContractProvider>
  );
};

export default App;