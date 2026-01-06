import React from 'react';

export const Header: React.FC = () => {
  return (
    <header className="top-0 z-50 w-full py-4 bg-slate-900/70 backdrop-blur-lg border-b border-slate-800/50">
      <div className="max-w-4xl mx-auto px-4 sm:px-8 text-center">
        <h1 className="text-4xl sm:text-5xl font-black tracking-tight text-transparent bg-clip-text bg-gradient-to-r from-purple-400 via-violet-400 to-violet-500">
          Virtual Try-On AI
        </h1>
        <p className="text-slate-400 mt-2">See yourself in new styles instantly.</p>
      </div>
    </header>
  );
};
