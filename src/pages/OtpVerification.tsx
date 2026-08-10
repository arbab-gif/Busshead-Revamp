import { useEffect, useState } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import ScreenShell from '../components/ScreenShell';
import OtpInput from '../components/OtpInput';
import Button from '../components/Button';

interface LocationState {
  email?: string;
  flow?: 'signup' | 'reset';
}

export default function OtpVerification() {
  const navigate = useNavigate();
  const location = useLocation();
  const { email, flow = 'signup' } = (location.state as LocationState) ?? {};

  const [code, setCode] = useState('');
  const [seconds, setSeconds] = useState(59);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    if (seconds === 0) return;
    const t = setInterval(() => setSeconds((s) => s - 1), 1000);
    return () => clearInterval(t);
  }, [seconds]);

  const handleVerify = () => {
    if (code.length < 6) return;
    setLoading(true);
    setTimeout(() => {
      navigate(flow === 'reset' ? '/set-new-password' : '/home');
    }, 700);
  };

  return (
    <ScreenShell
      showBack
      footer={
        <Button onClick={handleVerify} loading={loading} disabled={code.length < 6}>
          Verify
        </Button>
      }
    >
      <h1 className="text-[26px] font-bold text-content mb-1 mt-2">OTP Verification</h1>
      <p className="text-[13px] text-content-secondary mb-6">
        Enter a verification code send to <span className="font-semibold text-content">{email ?? 'your email'}</span>
      </p>
      <OtpInput onComplete={setCode} />
      <div className="mt-5 text-center space-y-2">
        <p className="text-[13px] text-content-secondary">
          {seconds > 0 ? `(00:${String(seconds).padStart(2, '0')})` : 'Code expired'}
        </p>
        <p className="text-[13px] text-content-secondary">
          Didn&apos;t receive a code?{' '}
          <button
            type="button"
            disabled={seconds > 0}
            onClick={() => setSeconds(59)}
            className="font-semibold text-brand-fg disabled:text-content-disabled disabled:font-medium"
          >
            Resend
          </button>
        </p>
      </div>
    </ScreenShell>
  );
}
