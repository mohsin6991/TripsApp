import React, { useState, useEffect, useRef } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import { ArrowLeft, Timer, CheckCircle } from 'lucide-react';
import { Button } from '../ui/Button';

export const OtpScreen: React.FC = () => {
  const location = useLocation();
  const navigate = useNavigate();
  const phoneNumber = location.state?.phoneNumber || '+966 5X XXX XXXX';
  
  const [otp, setOtp] = useState(['', '', '', '']);
  const [timeLeft, setTimeLeft] = useState(60);
  const [isVerifying, setIsVerifying] = useState(false);
  
  const inputRefs = useRef<(HTMLInputElement | null)[]>([]);

  useEffect(() => {
    if (timeLeft > 0) {
      const timer = setTimeout(() => setTimeLeft(timeLeft - 1), 1000);
      return () => clearTimeout(timer);
    }
  }, [timeLeft]);

  const handleChange = (index: number, value: string) => {
    if (value.length > 1) return;
    
    const newOtp = [...otp];
    newOtp[index] = value;
    setOtp(newOtp);

    // Auto-advance
    if (value !== '' && index < 3) {
      inputRefs.current[index + 1]?.focus();
    }
  };

  const handleKeyDown = (index: number, e: React.KeyboardEvent<HTMLInputElement>) => {
    // Handle backspace to move to previous field
    if (e.key === 'Backspace' && otp[index] === '' && index > 0) {
      inputRefs.current[index - 1]?.focus();
    }
  };

  const handleVerify = () => {
    setIsVerifying(true);
    // Simulate verification
    setTimeout(() => {
      setIsVerifying(false);
      navigate('/location');
    }, 1500);
  };

  const handleResend = () => {
    setTimeLeft(60);
    setOtp(['', '', '', '']);
    inputRefs.current[0]?.focus();
    // Logic to resend OTP
  };

  const isComplete = otp.every(digit => digit !== '');

  return (
    <div className="flex flex-col min-h-screen bg-background px-6 pt-8 pb-6 max-w-md mx-auto w-full">
      <div className="mb-8">
        <button 
          onClick={() => navigate(-1)} 
          className="p-2 -ml-2 text-gray-600 hover:text-primary transition-colors rounded-full hover:bg-gray-100"
        >
          <ArrowLeft className="h-6 w-6" />
        </button>
      </div>

      <div className="mb-10 text-center">
        <div className="mx-auto w-16 h-16 bg-success/10 rounded-full flex items-center justify-center mb-6">
          <CheckCircle className="h-8 w-8 text-success" />
        </div>
        <h2 className="text-2xl font-bold text-gray-900 mb-2">Verify Phone Number</h2>
        <p className="text-gray-500">
          Enter the 4-digit code sent to <br/>
          <span className="font-semibold text-gray-900" dir="ltr">{phoneNumber}</span>
        </p>
      </div>

      <div className="flex justify-center gap-4 mb-10" dir="ltr">
        {otp.map((digit, index) => (
          <input
            key={index}
            ref={(el) => { inputRefs.current[index] = el; }}
            type="text"
            inputMode="numeric"
            pattern="\d*"
            maxLength={1}
            value={digit}
            onChange={(e) => handleChange(index, e.target.value)}
            onKeyDown={(e) => handleKeyDown(index, e)}
            className="w-14 h-16 text-center text-3xl font-bold text-gray-900 border-b-2 border-gray-300 focus:border-primary focus:outline-none focus:bg-gray-50 transition-colors rounded-t-md"
          />
        ))}
      </div>

      <div className="space-y-6">
        <Button 
          fullWidth 
          onClick={handleVerify} 
          disabled={!isComplete}
          isLoading={isVerifying}
          variant="primary"
        >
          Verify Account
        </Button>

        <div className="text-center">
          {timeLeft > 0 ? (
            <div className="flex items-center justify-center text-sm text-gray-500 font-medium">
              <Timer className="h-4 w-4 mr-1.5" />
              Resend code in <span className="text-primary ml-1 w-6 text-left">{timeLeft}s</span>
            </div>
          ) : (
            <button 
              onClick={handleResend}
              className="text-sm font-bold text-primary hover:text-primary/80 transition-colors"
            >
              Resend Code
            </button>
          )}
        </div>
      </div>
    </div>
  );
};