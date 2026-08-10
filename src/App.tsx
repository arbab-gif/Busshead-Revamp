import { Routes, Route, useLocation } from 'react-router-dom';
import { AnimatePresence, motion } from 'framer-motion';
import DeviceFrame from './components/DeviceFrame';
import Splash from './pages/Splash';
import SignUp from './pages/SignUp';
import CompleteProfile from './pages/CompleteProfile';
import OtpVerification from './pages/OtpVerification';
import Login from './pages/Login';
import ForgotPassword from './pages/ForgotPassword';
import SetNewPassword from './pages/SetNewPassword';
import Home from './pages/Home';

const pageVariants = {
  initial: { opacity: 0, x: 24 },
  animate: { opacity: 1, x: 0 },
  exit: { opacity: 0, x: -24 },
};

function AnimatedPage({ children }: { children: React.ReactNode }) {
  return (
    <motion.div
      variants={pageVariants}
      initial="initial"
      animate="animate"
      exit="exit"
      transition={{ duration: 0.28, ease: [0.16, 1, 0.3, 1] }}
      className="absolute inset-0"
    >
      {children}
    </motion.div>
  );
}

export default function App() {
  const location = useLocation();

  return (
    <DeviceFrame>
      <div className="relative flex-1 overflow-hidden">
        <AnimatePresence mode="wait" initial={false}>
          <Routes location={location} key={location.pathname}>
            <Route path="/" element={<AnimatedPage><Splash /></AnimatedPage>} />
            <Route path="/sign-up" element={<AnimatedPage><SignUp /></AnimatedPage>} />
            <Route path="/complete-profile" element={<AnimatedPage><CompleteProfile /></AnimatedPage>} />
            <Route path="/verify-email" element={<AnimatedPage><OtpVerification /></AnimatedPage>} />
            <Route path="/login" element={<AnimatedPage><Login /></AnimatedPage>} />
            <Route path="/forgot-password" element={<AnimatedPage><ForgotPassword /></AnimatedPage>} />
            <Route path="/verify-reset" element={<AnimatedPage><OtpVerification /></AnimatedPage>} />
            <Route path="/set-new-password" element={<AnimatedPage><SetNewPassword /></AnimatedPage>} />
            <Route path="/home" element={<AnimatedPage><Home /></AnimatedPage>} />
          </Routes>
        </AnimatePresence>
      </div>
    </DeviceFrame>
  );
}
