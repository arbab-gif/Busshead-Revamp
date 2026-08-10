import { InputHTMLAttributes, forwardRef } from 'react';

interface PhoneFieldProps extends InputHTMLAttributes<HTMLInputElement> {
  label?: string;
  required?: boolean;
}

const PhoneField = forwardRef<HTMLInputElement, PhoneFieldProps>(({ label, required, className = '', ...rest }, ref) => {
  return (
    <div>
      {label && (
        <label className="block text-[13px] font-medium text-content mb-1.5">
          {label} {required && <span className="text-danger">*</span>}
        </label>
      )}
      <div className="flex h-[52px] items-center rounded-2xl border border-default bg-surface pl-4 pr-2 gap-2 transition-all duration-150 focus-within:border-brand focus-within:ring-2 focus-within:ring-brand/20">
        <span className="text-lg leading-none">🇺🇸</span>
        <span className="text-[15px] text-content-secondary">+1</span>
        <span className="h-5 w-px bg-border-default mx-1" />
        <input
          ref={ref}
          type="tel"
          inputMode="numeric"
          className={`flex-1 h-full bg-transparent outline-none text-[15px] text-content placeholder:text-content-tertiary ${className}`}
          {...rest}
        />
      </div>
    </div>
  );
});
PhoneField.displayName = 'PhoneField';
export default PhoneField;
