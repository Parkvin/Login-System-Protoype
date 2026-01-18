
import React from 'react';

interface AndroidLayoutProps {
  children: React.ReactNode;
  title?: string;
  onBack?: () => void;
}

export const AndroidLayout: React.FC<AndroidLayoutProps> = ({ children, title, onBack }) => {
  return (
    <div className="flex flex-col h-full bg-white text-gray-800">
      {/* Header */}
      {title && (
        <div className="px-4 py-6 flex items-center border-b border-gray-100">
          {onBack && (
            <button onClick={onBack} className="p-2 mr-2 rounded-full hover:bg-gray-100 transition-colors">
              <svg className="w-6 h-6 text-gray-700" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
              </svg>
            </button>
          )}
          <h1 className="text-xl font-medium text-gray-900">{title}</h1>
        </div>
      )}

      {/* Content */}
      <div className="flex-1 overflow-y-auto px-6 py-8">
        {children}
      </div>
    </div>
  );
};
