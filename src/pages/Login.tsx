import { useState, FormEvent } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import ScreenShell from '../components/ScreenShell';
import TextField from '../components/TextField';
import PasswordField from '../components/PasswordField';
import Button from '../components/Button';

export default function Login() {
  const navigate = useNavigate();
  const [loading, setLoading] = useState(false);
  const [form, setForm] = useState({ email: '', password: '' });

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setTimeout(() => navigate('/home'), 700);
  };

  return (
    <ScreenShell
      footer={
        <>
          <Button form="login-form" type="submit" loading={loading}>
            Log in
          </Button>
          <p className="text-center text-[13px] text-content-secondary">
            Don&apos;t have an account?{' '}
            <Link to="/sign-up" className="font-semibold text-brand-fg">
              Register
            </Link>
          </p>
        </>
      }
    >
      <h1 className="text-[26px] font-bold text-content mb-6 mt-2">Log in</h1>
      <form id="login-form" onSubmit={handleSubmit} className="space-y-4">
        <TextField
          label="Email"
          required
          type="email"
          placeholder="Enter Email Address"
          value={form.email}
          onChange={(e) => setForm({ ...form, email: e.target.value })}
        />
        <div>
          <PasswordField
            label="Password"
            required
            placeholder="Enter Password"
            value={form.password}
            onChange={(e) => setForm({ ...form, password: e.target.value })}
          />
          <div className="flex justify-end mt-2">
            <Link to="/forgot-password" className="text-[13px] font-semibold text-brand-fg">
              Forgot Password?
            </Link>
          </div>
        </div>
      </form>
    </ScreenShell>
  );
}
