import { useState, FormEvent } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import ScreenShell from '../components/ScreenShell';
import TextField from '../components/TextField';
import PasswordField from '../components/PasswordField';
import Checkbox from '../components/Checkbox';
import Button from '../components/Button';
import StepDots from '../components/StepDots';

export default function SignUp() {
  const navigate = useNavigate();
  const [loading, setLoading] = useState(false);
  const [agreed, setAgreed] = useState(false);
  const [form, setForm] = useState({
    firstName: '',
    lastName: '',
    email: '',
    password: '',
    confirm: '',
  });
  const mismatch = form.confirm.length > 0 && form.password !== form.confirm;
  const canSubmit = agreed && !mismatch;

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (!canSubmit) return;
    setLoading(true);
    setTimeout(() => navigate('/complete-profile'), 700);
  };

  const set = (key: keyof typeof form) => (e: React.ChangeEvent<HTMLInputElement>) =>
    setForm({ ...form, [key]: e.target.value });

  return (
    <ScreenShell
      step={<StepDots total={3} current={0} />}
      footer={
        <>
          <Button form="signup-form" type="submit" loading={loading} disabled={!canSubmit}>
            Sign up
          </Button>
          <p className="text-center text-[13px] text-content-secondary">
            Already have an account?{' '}
            <Link to="/login" className="font-semibold text-brand-fg">
              Log in
            </Link>
          </p>
        </>
      }
    >
      <h1 className="text-[26px] font-bold text-content mb-6">Sign up</h1>
      <form id="signup-form" onSubmit={handleSubmit} className="space-y-4">
        <div className="grid grid-cols-2 gap-3">
          <TextField label="First Name" required placeholder="Enter First Name" value={form.firstName} onChange={set('firstName')} />
          <TextField label="Last Name" required placeholder="Enter Last Name" value={form.lastName} onChange={set('lastName')} />
        </div>
        <TextField label="Email" required type="email" placeholder="Enter Email Address" value={form.email} onChange={set('email')} />
        <PasswordField label="Password" required placeholder="Enter Password" value={form.password} onChange={set('password')} />
        <PasswordField
          label="Confirm Password"
          required
          placeholder="Enter Password"
          value={form.confirm}
          onChange={set('confirm')}
          error={mismatch ? 'Passwords do not match' : undefined}
        />
        <Checkbox checked={agreed} onChange={setAgreed}>
          By signing up, you accept our <span className="font-semibold text-content">Terms &amp; Conditions</span> &amp;{' '}
          <span className="font-semibold text-content">Privacy Policy</span>
        </Checkbox>
      </form>
    </ScreenShell>
  );
}
