
import React from 'react';

interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: 'primary' | 'secondary';
  text: string;
}

const Button: React.FC<ButtonProps> = ({ variant = 'primary', text, className, ...props }) => {
  const baseStyles = "w-full py-4 px-6 rounded-2xl font-semibold text-white transition-all transform active:scale-[0.98] shadow-lg";
  
  const variants = {
    primary: "bg-gradient-to-r from-[#1E7EC8] via-[#1FA4B8] to-[#16BFB3] hover:brightness-110",
    secondary: "bg-transparent text-white/80 hover:text-white"
  };

  return (
    <button 
      className={`${baseStyles} ${variants[variant]} ${className || ''}`}
      {...props}
    >
      {text}
    </button>
  );
};

export default Button;
