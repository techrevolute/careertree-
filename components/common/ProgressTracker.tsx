
import React from 'react';
import { LeafIcon } from '../IconComponents';

interface ProgressTrackerProps {
  current: number;
  total: number;
}

const ProgressTracker: React.FC<ProgressTrackerProps> = ({ current, total }) => {
  return (
    <div className="flex justify-center items-center gap-1 md:gap-1.5">
      {Array.from({ length: total }).map((_, index) => (
        <LeafIcon
          key={index}
          className={`w-5 h-5 md:w-6 md:h-6 transition-colors duration-300 ${
            index < current ? 'text-emerald-400' : 'text-gray-300'
          }`}
        />
      ))}
    </div>
  );
};

export default ProgressTracker;
