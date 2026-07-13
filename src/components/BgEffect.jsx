import React from 'react';

export default function BgEffect({ children, className }) {
  return (
    <div className={`min-h-screen flex items-center justify-center px-4 py-8 ${className}`}>
      <div className="w-full max-w-md">
        <div className="bg-white/10 backdrop-blur-lg rounded-3xl shadow-2xl p-8 border border-white/20">
          {children}
        </div>
      </div>
    </div>
  );
}
a