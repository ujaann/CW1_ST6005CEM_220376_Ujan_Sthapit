import { useEffect, useState } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import Navbar from '../../components/Navbar/Navbar';
import axiosInstance from '../../utils/axiosInstance'; // Adjust path as needed
import { useAuth } from '../../utils/auth_context';
import type { ResendOtpApiResponse, VerifyOtpApiResponse, VerifyOtpResponse } from './otp_response';

interface LocationState {
  email?: string;
}

const OtpVerification = () => {
  const location = useLocation();
  const navigate = useNavigate();
  const [otp, setOtp] = useState<string>('');
  const [error, setError] = useState<string>('');
  const [isSubmitting, setIsSubmitting] = useState<boolean>(false);
  const [verificationSuccess, setVerificationSuccess] = useState<boolean>(false);
    const {login}=useAuth();
  // Get email from navigation state
  const email = (location.state as LocationState)?.email;

  const handleOtpSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    
    if (!otp || otp.length !== 6) {
      setError('Please enter a valid 6-digit OTP');
      return;
    }

    setIsSubmitting(true);

    try {
      const response = await axiosInstance.post<VerifyOtpApiResponse>('/api/user/verify-otp', {
        email,
        otp
      });

      if (!response.data.error) {
        setVerificationSuccess(true);
        // Optional: Store token if your backend returns one
        login(response.data.accessToken);
      } else {
        setError(response.data.message || 'Verification failed');
      }
    } catch (err: any) {
      setError(err.response?.data?.message || 'An error occurred during verification');
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleResendOtp = async () => {
    setError('');
    
    try {
      const response = await axiosInstance.post<ResendOtpApiResponse>('/api/user/resend-otp', { email });
      
      if (!response.data.error) {
        
        alert('New OTP has been sent to your email');
      } else {
        setError(response.data.message || 'Failed to resend OTP');
      }
    } catch (err: any) {
      setError(err.response?.data?.message || 'Failed to resend OTP');
    }
  };

// In your component:
useEffect(() => {
  if (!email) {
    navigate('/signup');
  }
}, [email, navigate]);

  if (verificationSuccess) {
    return (
      <>
        <Navbar userInfo={null} onSearchNote={() => {}} handleClearSearch={() => {}} />
        <div className="flex items-center justify-center mt-24">
          <div className="w-96 bg-white border border-slate-400 rounded-xl px-7 py-10 text-center">
            <div className="text-green-500 mb-4">
              <svg xmlns="http://www.w3.org/2000/svg" className="h-12 w-12 mx-auto" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
              </svg>
            </div>
            <h4 className="text-2xl mb-4">Verification Successful!</h4>
            <p className="mb-6">Your email has been successfully verified.</p>
            <Link to="/login" className="btn-primary block">
              Continue to Login
            </Link>
          </div>
        </div>
      </>
    );
  }

  return (
    <>
      <Navbar userInfo={null} onSearchNote={() => {}} handleClearSearch={() => {}} />
      <div className="flex items-center justify-center mt-24">
        <div className="w-96 bg-white border border-slate-400 rounded-xl px-7 py-10">
          <form onSubmit={handleOtpSubmit}>
            <h4 className="text-2xl mb-7">Verify OTP</h4>
            
            <p className="text-sm mb-4">We've sent a 6-digit OTP to {email}</p>
            
            <input
              type="text"
              placeholder="Enter OTP"
              className="input-box"
              value={otp}
              onChange={(e) => {
                const value = e.target.value.replace(/\D/g, '').slice(0, 6);
                setOtp(value);
              }}
              maxLength={6}
              inputMode="numeric"
              pattern="\d{6}"
            />
            
            {error && <p className="text-red-500 text-xs pb-1">{error}</p>}
            
            <button 
              type="submit" 
              className="btn-primary"
              disabled={isSubmitting}
            >
              {isSubmitting ? 'Verifying...' : 'Verify OTP'}
            </button>

            <div className="text-sm text-center mt-4">
              <p>
                Didn't receive code?{' '}
                <button 
                  type="button" 
                  onClick={handleResendOtp}
                  className="font-medium text-primary underline"
                >
                  Resend OTP
                </button>
              </p>
            </div>
          </form>
        </div>
      </div>
    </>
  );
};

export default OtpVerification;