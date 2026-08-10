import { ReactNode } from 'react';

interface CheckboxProps {
  checked: boolean;
  onChange: (v: boolean) => void;
  children: ReactNode;
}

export default function Checkbox({ checked, onChange, children }: CheckboxProps) {
  return (
    <label className="flex items-start gap-3 cursor-pointer select-none">
      <button
        type="button"
        role="checkbox"
        aria-checked={checked}
        onClick={() => onChange(!checked)}
        className={`mt-0.5 shrink-0 h-5 w-5 rounded-md border flex items-center justify-center transition-all duration-150
          ${checked ? 'bg-gold border-transparent' : 'bg-surface border-strong'}`}
      >
        {checked && (
          <svg width="12" height="10" viewBox="0 0 12 10" fill="none">
            <path d="M1 5l3.2 3.2L11 1" stroke="var(--ink-on-gold)" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
          </svg>
        )}
      </button>
      <span className="text-[13px] leading-5 text-content-secondary">{children}</span>
    </label>
  );
}
