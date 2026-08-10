import { useState, FormEvent } from 'react';
import { useNavigate } from 'react-router-dom';
import ScreenShell from '../components/ScreenShell';
import TextField from '../components/TextField';
import Button from '../components/Button';

export default function ForgotPassword() {
  const navigate = useNavigate();
  const [loading, setLoading] = useState(false);
  const [email, setEmail] = useState('');

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setTimeout(() => navigate('/verify-reset', { state: { email, flow: 'reset' } }), 700);
  };

  return (
    <ScreenShell
      showBack
      footer={
        <Button form="forgot-form" type="submit" loading={loading}>
          Continue
        </Button>
      }
    >
      <h1 className="text-[26px] font-bold text-content mb-1 mt-2">Forgot Password?</h1>
      <p className="text-[13px] text-content-secondary mb-6">
        Enter your email and we&apos;ll send you a verification code.
      </p>
      <form id="forgot-form" onSubmit={handleSubmit}>
        <TextField
          label="Email"
          required
          type="email"
          placeholder="Enter Email Address"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
        />
      </form>
    </ScreenShell>
  );
}
