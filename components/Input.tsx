
import React from 'react';

interface InputProps extends React.InputHTMLAttributes<HTMLInputElement> {
  label: string;
  error?: string;
}

export const Input: React.FC<InputProps> = ({ label, error, ...props }) => {
  return (
    <div className="mb-6 w-full">
      <div className="relative">
        <input
          {...props}
          placeholder=" "
          className={`block w-full px-4 pt-6 pb-2 text-gray-900 bg-gray-50 border-b-2 appearance-none focus:outline-none focus:ring-0 transition-colors peer ${
            error ? 'border-red-500 focus:border-red-500' : 'border-gray-300 focus:border-gray-600'
          }`}
        />
        <label
          className={`absolute text-sm duration-300 transform -translate-y-4 scale-75 top-4 z-10 origin-[0] left-4 peer-placeholder-shown:scale-100 peer-placeholder-shown:translate-y-0 peer-focus:scale-75 peer-focus:-translate-y-4 ${
            error ? 'text-red-500' : 'text-gray-500 peer-focus:text-gray-600'
          }`}
        >
          {label}
        </label>
      </div>
      {error && <p className="mt-1 text-xs text-red-500 font-medium pl-1">{error}</p>}
    </div>
  );
};
