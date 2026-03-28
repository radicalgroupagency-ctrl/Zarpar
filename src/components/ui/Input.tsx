import React from 'react';

export interface InputProps extends React.InputHTMLAttributes<HTMLInputElement> {
  label?: string;
  error?: string;
  icon?: React.ReactNode;
}

export const Input = React.forwardRef<HTMLInputElement, InputProps>(
  ({ className = '', type, label, error, icon, ...props }, ref) => {
    return (
      <div className="w-full relative">
        {label && (
          <label className="block text-sm font-medium text-[#A7EBF2] mb-1.5">
            {label}
            {props.required && <span className="text-[#FF4757] ml-1">*</span>}
          </label>
        )}
        <div className="relative flex items-center">
          {icon && (
            <div className="absolute left-3 text-[#5483B3] flex items-center pointer-events-none">
              {icon}
            </div>
          )}
          <input
            type={type}
            className={`
              flex h-12 w-full rounded-lg border bg-[#011C40] px-3 py-2 text-sm text-white placeholder:text-[#5483B3]
              focus:outline-none focus:ring-2 focus:ring-[#00D4AA] focus:border-transparent transition-all
              disabled:cursor-not-allowed disabled:opacity-50
              ${icon ? 'pl-10' : ''}
              ${error ? 'border-[#FF4757] ring-1 ring-[#FF4757]' : 'border-[#023859]'}
              ${className}
            `}
            ref={ref}
            {...props}
          />
        </div>
        {error && (
          <p className="mt-1.5 text-sm text-[#FF4757] animate-fade-in">{error}</p>
        )}
      </div>
    );
  }
);
Input.displayName = "Input";
