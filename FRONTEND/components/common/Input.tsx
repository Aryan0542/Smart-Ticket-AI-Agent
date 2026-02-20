import React, { InputHTMLAttributes } from 'react';

interface InputProps extends InputHTMLAttributes<HTMLInputElement> {
  label?: string;
  id: string;
}

const Input: React.FC<InputProps> = ({
  label,
  id,
  className = '',
  ...props
}) => {
  return (
    <div className="w-full">
      {label && (
        <label
          htmlFor={id}
          className="block text-sm font-medium text-slate-300 mb-2 tracking-wide"
        >
          {label}
        </label>
      )}

      <input
        id={id}
        className={`
          w-full px-4 py-2.5
          bg-slate-700/70
          border border-slate-600/60
          rounded-lg
          text-slate-100
          placeholder-slate-400
          shadow-sm
          transition-all duration-200
          focus:outline-none
          focus:ring-2 focus:ring-sky-500/70
          focus:border-sky-500
          focus:bg-slate-700
          hover:border-slate-500
          disabled:opacity-50 disabled:cursor-not-allowed
          sm:text-sm
          ${className}
        `}
        {...props}
      />
    </div>
  );
};

export default Input;