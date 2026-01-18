
import React from 'react';

interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: 'primary' | 'text';
}

export const Button: React.FC<ButtonProps> = ({ children, variant = 'primary', className = '', ...props }) => {
  const baseStyles = "w-full py-3 px-6 rounded-xl font-medium transition-all duration-200 active:scale-[0.98]";
  const variants = {
    primary: "bg-gray-800 text-white shadow-md hover:bg-gray-700 disabled:bg-gray-300",
    text: "bg-transparent text-gray-600 hover:bg-gray-100"
  };

  return (
    <button className={`${baseStyles} ${variants[variant]} ${className}`} {...props}>
      {children}
    </button>
  );
};
