
import React from 'react';
import { LeafIcon, ArrowRight } from './IconComponents';

interface WelcomePageProps {
  onBegin: () => void;
}

const WelcomePage: React.FC<WelcomePageProps> = ({ onBegin }) => {
  return (
    <div className="flex flex-col items-center justify-center min-h-screen bg-gradient-to-br from-rose-50 to-white p-6 text-center overflow-hidden animate-fade-in">
      <div className="flex flex-col items-center justify-center">
        <div className="animate-float">
          <LeafIcon className="w-24 h-24 text-rose-400" />
        </div>
        <h1 className="text-6xl md:text-7xl font-bold text-gray-800 tracking-tight mt-4 animate-text-focus-in">
          CareerTree+
        </h1>
        <p className="text-lg text-gray-600 mt-4 animate-fade-in-up-1">
          Your Personal AI Career Guide
        </p>
      </div>

      <button
        onClick={onBegin}
        className="mt-16 bg-rose-400 text-white font-bold py-4 px-10 rounded-full shadow-lg hover:bg-rose-500 transform hover:scale-105 transition-all duration-300 ease-in-out text-lg flex items-center justify-center gap-2 animate-fade-in-up-2"
      >
        Let's Begin <ArrowRight className="w-6 h-6" />
      </button>
    </div>
  );
};

export default WelcomePage;
