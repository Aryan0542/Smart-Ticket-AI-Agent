import React from 'react';

const Spinner: React.FC<{ size?: 'sm' | 'md' | 'lg' }> = ({ size = 'md' }) => {
  const sizeClasses = {
    sm: 'h-6 w-6',
    md: 'h-12 w-12',
    lg: 'h-20 w-20',
  };

  return (
    <div className="relative flex items-center justify-center">
      <div
        className={`
          ${sizeClasses[size]}
          animate-spin
          rounded-full
          border-[3px]
          border-slate-700/60
          border-t-sky-500
          border-r-sky-400/70
          shadow-md
        `}
      />
    </div>
  );
};

export default Spinner;