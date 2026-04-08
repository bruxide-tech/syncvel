
import React from 'react';

interface InputProps extends React.InputHTMLAttributes<HTMLInputElement> {
  label?: string;
  isTransparent?: boolean;
}

const Input: React.FC<InputProps> = ({ label, className, isTransparent = false, ...props }) => {
  return (
    <div className="w-full mb-4">
      {label && (
        <label className={`block text-sm font-bold mb-2 ml-1 ${isTransparent ? 'text-white/90' : 'text-gray-700'}`}>
          {label}
        </label>
      )}
      <input
        className={`
          w-full 
          rounded-[20px] 
          px-5 
          py-4 
          transition-all 
          focus:outline-none 
          ${isTransparent 
            ? 'bg-white/15 backdrop-blur-md border border-white/10 text-white placeholder-white/50 focus:ring-2 focus:ring-white/20' 
            : 'bg-white border border-gray-100 text-gray-900 placeholder-gray-400 shadow-sm focus:ring-2 focus:ring-[#1E7EC8]/10 focus:border-[#1E7EC8]/30'
          }
          ${className || ''}
        `}
        {...props}
      />
    </div>
  );
};

export default Input;
