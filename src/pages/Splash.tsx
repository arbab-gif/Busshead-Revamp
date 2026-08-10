import { useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import logo from '../assets/busshead-logo.png';

export default function Splash() {
  const navigate = useNavigate();

  useEffect(() => {
    const t = setTimeout(() => navigate('/login', { replace: true }), 1900);
    return () => clearTimeout(t);
  }, [navigate]);

  return (
    <div className="relative flex h-full w-full items-center justify-center overflow-hidden bg-gold">
      <motion.img
        src={logo}
        alt="Busshead"
        initial={{ opacity: 0, scale: 0.8, y: 12 }}
        animate={{ opacity: 1, scale: 1, y: 0 }}
        transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
        className="w-[62%] max-w-[260px] drop-shadow-xl"
      />
      <motion.div
        initial={{ width: 0 }}
        animate={{ width: '40%' }}
        transition={{ delay: 0.4, duration: 1.2, ease: 'easeInOut' }}
        className="absolute bottom-10 h-1 rounded-full bg-[color:var(--ink-on-gold)]/30"
      />
    </div>
  );
}
