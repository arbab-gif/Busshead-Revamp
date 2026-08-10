import { useRef, useState, ClipboardEvent, KeyboardEvent, ChangeEvent } from 'react';
import { motion } from 'framer-motion';

interface OtpInputProps {
  length?: number;
  onComplete?: (code: string) => void;
}

export default function OtpInput({ length = 6, onComplete }: OtpInputProps) {
  const [digits, setDigits] = useState<string[]>(Array(length).fill(''));
  const inputs = useRef<(HTMLInputElement | null)[]>([]);

  const setDigit = (index: number, value: string) => {
    const next = [...digits];
    next[index] = value;
    setDigits(next);
    if (next.every((d) => d !== '')) onComplete?.(next.join(''));
  };

  const handleChange = (index: number) => (e: ChangeEvent<HTMLInputElement>) => {
    const value = e.target.value.replace(/\D/g, '').slice(-1);
    setDigit(index, value);
    if (value && index < length - 1) inputs.current[index + 1]?.focus();
  };

  const handleKeyDown = (index: number) => (e: KeyboardEvent<HTMLInputElement>) => {
    if (e.key === 'Backspace' && !digits[index] && index > 0) {
      inputs.current[index - 1]?.focus();
    }
  };

  const handlePaste = (e: ClipboardEvent<HTMLInputElement>) => {
    e.preventDefault();
    const pasted = e.clipboardData.getData('text').replace(/\D/g, '').slice(0, length).split('');
    const next = Array(length).fill('');
    pasted.forEach((d, i) => (next[i] = d));
    setDigits(next);
    if (pasted.length === length) onComplete?.(next.join(''));
    inputs.current[Math.min(pasted.length, length - 1)]?.focus();
  };

  return (
    <div className="flex justify-between gap-2">
      {digits.map((digit, i) => (
        <motion.input
          key={i}
          ref={(el) => (inputs.current[i] = el)}
          value={digit}
          onChange={handleChange(i)}
          onKeyDown={handleKeyDown(i)}
          onPaste={handlePaste}
          inputMode="numeric"
          maxLength={1}
          animate={digit ? { scale: [1, 1.08, 1] } : {}}
          transition={{ duration: 0.18 }}
          className={`h-12 w-12 rounded-2xl border text-center text-lg font-semibold text-content bg-surface outline-none transition-colors
            ${digit ? 'border-brand' : 'border-default'} focus:border-brand focus:ring-2 focus:ring-brand/20`}
        />
      ))}
    </div>
  );
}
