import { useState, FormEvent } from 'react';
import { useNavigate } from 'react-router-dom';
import ScreenShell from '../components/ScreenShell';
import PasswordField from '../components/PasswordField';
import Button from '../components/Button';

export default function SetNewPassword() {
  const navigate = useNavigate();
  const [loading, setLoading] = useState(false);
  const [form, setForm] = useState({ password: '', confirm: '' });
  const mismatch = form.confirm.length > 0 && form.password !== form.confirm;

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (mismatch) return;
    setLoading(true);
    setTimeout(() => navigate('/login', { state: { passwordReset: true } }), 700);
  };

  return (
    <ScreenShell
      showBack
      footer={
        <Button form="reset-form" type="submit" loading={loading} disabled={mismatch}>
          Updated Password
        </Button>
      }
    >
      <h1 className="text-[26px] font-bold text-content mb-1 mt-2">Set a New Password</h1>
      <p className="text-[13px] text-content-secondary mb-6">Create a new password and remember it</p>
      <form id="reset-form" onSubmit={handleSubmit} className="space-y-4">
        <PasswordField
          label="New Password"
          required
          placeholder="Enter Password"
          value={form.password}
          onChange={(e) => setForm({ ...form, password: e.target.value })}
        />
        <PasswordField
          label="Confirm New Password"
          required
          placeholder="Enter Password"
          value={form.confirm}
          onChange={(e) => setForm({ ...form, confirm: e.target.value })}
          error={mismatch ? 'Passwords do not match' : undefined}
        />
      </form>
    </ScreenShell>
  );
}
