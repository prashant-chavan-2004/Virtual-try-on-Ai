import React from 'react';
import { ResultPlaceholderIcon } from './Icons';

interface ResultDisplayProps {
  title: string;
  generatedImage: string | null;
  isLoading: boolean;
  error: string | null;
}

export const ResultDisplay: React.FC<ResultDisplayProps> = ({ title, generatedImage, isLoading, error }) => {
  const renderContent = () => {
    if (isLoading) {
      return (
        <div className="flex flex-col items-center justify-center h-full text-center">
          <div className="w-12 h-12 border-4 border-dashed rounded-full animate-spin border-indigo-400 mb-4"></div>
          <p className="text-lg font-semibold text-slate-300">Generating Your Look...</p>
        </div>
      );
    }
    if (error) {
      const isRateLimitError = error.includes('Too many requests') || error.includes('exceeded the free usage limit');
      
      const icon = isRateLimitError ? (
         <svg xmlns="http://www.w3.org/2000/svg" className="h-12 w-12 mb-3" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
         </svg>
      ) : (
         <svg xmlns="http://www.w3.org/2000/svg" className="h-12 w-12 mb-3" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4m0 4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
        </svg>
      );

      const errorTitle = isRateLimitError ? "Rate Limit Reached" : "An Error Occurred";
      
      return (
        <div className="flex flex-col items-center justify-center h-full text-center text-amber-400 p-4">
          {icon}
          <p className="font-bold">{errorTitle}</p>
          <p className="text-sm max-w-xs">{error}</p>
        </div>
      );
    }
    if (generatedImage) {
      return <img src={generatedImage} alt="Generated try-on" className="w-full h-full object-contain rounded-lg" />;
    }
    return (
      <div className="flex flex-col items-center justify-center h-full text-center text-slate-500">
        <ResultPlaceholderIcon className="w-16 h-16 mb-4" />
        <p className="font-semibold text-slate-400">Your Result Will Appear Here</p>
        <p className="text-sm">Upload both images and click "Try It On"</p>
      </div>
    );
  };

  return (
     <div className="w-full flex flex-col items-center gap-4">
        <h2 className="text-xl font-bold text-slate-300">{title}</h2>
        <div className={`relative w-full aspect-square max-w-lg rounded-2xl bg-slate-800/30 p-1 border-2 border-dashed border-indigo-500/30`}>
          <div className="w-full h-full bg-slate-900/70 rounded-[11px] flex items-center justify-center p-2">
           {renderContent()}
          </div>
        </div>
    </div>
  );
};
