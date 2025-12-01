import React, { useEffect } from 'react';
import { LeafIcon } from './IconComponents';

interface IntroPageProps {
  onComplete: () => void;
}

const IntroPage: React.FC<IntroPageProps> = ({ onComplete }) => {
  useEffect(() => {
    const timer = setTimeout(() => {
      onComplete();
    }, 4000); // Automatically transition after 4 seconds

    return () => clearTimeout(timer); // Cleanup timer on component unmount
  }, [onComplete]);

  return (
    <div className="flex flex-col items-center justify-center min-h-screen bg-gradient-to-br from-[#A8E6CF] via-[#D6A4E6] to-[#FFB6B9] p-6 text-center overflow-hidden">
      <div className="flex flex-col items-center justify-center">
        <div className="animate-float">
          <LeafIcon className="w-24 h-24 text-white" />
        </div>
        <h1 className="text-5xl md:text-6xl font-bold text-white tracking-wider animate-text-focus-in mt-4" style={{textShadow: '2px 2px 4px rgba(0,0,0,0.2)'}}>
          AI INSTITUTE
        </h1>
        <p className="text-md italic text-white/90 mt-8 animate-fade-in-up-2">
          Developed by – Shweta Anil Gaikwad 💖
        </p>
      </div>
    </div>
  );
};

export default IntroPage;
