import { useState, FormEvent } from 'react';
import { useNavigate } from 'react-router-dom';
import ScreenShell from '../components/ScreenShell';
import AvatarUpload from '../components/AvatarUpload';
import PhoneField from '../components/PhoneField';
import Button from '../components/Button';
import StepDots from '../components/StepDots';

export default function CompleteProfile() {
  const navigate = useNavigate();
  const [loading, setLoading] = useState(false);
  const [bio, setBio] = useState('');
  const [phone, setPhone] = useState('');

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setTimeout(() => navigate('/verify-email', { state: { flow: 'signup' } }), 700);
  };

  return (
    <ScreenShell
      showBack
      title="Complete Profile"
      footer={
        <Button form="profile-form" type="submit" loading={loading}>
          Continue
        </Button>
      }
    >
      <div className="mb-6 mt-2">
        <StepDots total={3} current={1} />
      </div>
      <div className="flex justify-center mb-6">
        <AvatarUpload />
      </div>
      <form id="profile-form" onSubmit={handleSubmit} className="space-y-4">
        <div>
          <label className="block text-[13px] font-medium text-content mb-1.5">
            Bio <span className="text-danger">*</span>
          </label>
          <textarea
            required
            rows={3}
            placeholder="Tell us a little about yourself"
            value={bio}
            onChange={(e) => setBio(e.target.value)}
            className="w-full rounded-2xl border border-default bg-surface px-4 py-3 text-[15px] text-content placeholder:text-content-tertiary outline-none resize-none transition-all duration-150 focus:border-brand focus:ring-2 focus:ring-brand/20"
          />
        </div>
        <PhoneField
          label="Phone Number"
          required
          placeholder="XXXX XXXX XXX"
          value={phone}
          onChange={(e) => setPhone(e.target.value)}
        />
      </form>
    </ScreenShell>
  );
}
