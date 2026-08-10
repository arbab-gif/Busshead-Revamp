import { ButtonHTMLAttributes, ReactNode } from 'react';
import { motion } from 'framer-motion';

type Variant = 'primary' | 'secondary' | 'ghost';

interface ButtonProps extends Omit<ButtonHTMLAttributes<HTMLButtonElement>, 'children'> {
  variant?: Variant;
  loading?: boolean;
  children: ReactNode;
}

const base =
  'w-full h-12 rounded-full font-semibold text-[15px] flex items-center justify-center gap-2 transition-colors disabled:opacity-40 disabled:pointer-events-none';

const variants: Record<Variant, string> = {
  primary: 'bg-gold text-brand-on shadow-brand',
  secondary: 'bg-surface text-content border border-default',
  ghost: 'bg-transparent text-brand-fg',
};

export default function Button({ variant = 'primary', loading, className = '', children, disabled, ...rest }: ButtonProps) {
  return (
    <motion.button
      whileTap={{ scale: 0.97 }}
      whileHover={{ filter: 'brightness(1.04)' }}
      transition={{ type: 'spring', stiffness: 500, damping: 30 }}
      className={`${base} ${variants[variant]} ${className}`}
      disabled={disabled || loading}
      {...(rest as any)}
    >
      {loading ? (
        <span className="h-4 w-4 rounded-full border-2 border-current border-t-transparent animate-spin" />
      ) : (
        children
      )}
    </motion.button>
  );
}
