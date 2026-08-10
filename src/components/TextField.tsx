import { InputHTMLAttributes, ReactNode, forwardRef } from 'react';

interface TextFieldProps extends InputHTMLAttributes<HTMLInputElement> {
  label?: string;
  required?: boolean;
  error?: string;
  rightElement?: ReactNode;
  containerClassName?: string;
}

const TextField = forwardRef<HTMLInputElement, TextFieldProps>(
  ({ label, required, error, rightElement, containerClassName = '', className = '', id, ...rest }, ref) => {
    const inputId = id ?? label?.toLowerCase().replace(/\s+/g, '-');
    return (
      <div className={containerClassName}>
        {label && (
          <label htmlFor={inputId} className="block text-[13px] font-medium text-content mb-1.5">
            {label} {required && <span className="text-danger">*</span>}
          </label>
        )}
        <div className="relative">
          <input
            ref={ref}
            id={inputId}
            className={`w-full h-[52px] rounded-2xl border bg-surface px-4 text-[15px] text-content placeholder:text-content-tertiary outline-none transition-all duration-150
              ${error ? 'border-danger focus:ring-2 focus:ring-danger/30' : 'border-default focus:border-brand focus:ring-2 focus:ring-brand/20'}
              ${rightElement ? 'pr-12' : ''} ${className}`}
            {...rest}
          />
          {rightElement && (
            <div className="absolute right-3 top-1/2 -translate-y-1/2">{rightElement}</div>
          )}
        </div>
        {error && <p className="mt-1 text-[12px] text-danger">{error}</p>}
      </div>
    );
  }
);
TextField.displayName = 'TextField';
export default TextField;
