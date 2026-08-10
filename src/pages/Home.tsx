import { motion } from 'framer-motion';
import { useNavigate } from 'react-router-dom';
import ScreenShell from '../components/ScreenShell';
import Button from '../components/Button';
import logo from '../assets/busshead-logo.png';

export default function Home() {
  const navigate = useNavigate();
  return (
    <ScreenShell
      footer={
        <Button variant="secondary" onClick={() => navigate('/login')}>
          Log out
        </Button>
      }
    >
      <div className="flex flex-col items-center justify-center h-full text-center gap-4 pt-16">
        <motion.img
          initial={{ opacity: 0, scale: 0.85 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.5 }}
          src={logo}
          className="w-28 rounded-2xl shadow-md"
        />
        <h1 className="text-[22px] font-bold text-content">You&apos;re in 🎉</h1>
        <p className="text-[14px] text-content-secondary max-w-[260px]">
          Auth flow complete — the feed, stories, and posting experience come next.
        </p>
      </div>
    </ScreenShell>
  );
}
