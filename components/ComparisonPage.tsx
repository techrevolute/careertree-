
import React from 'react';
import { Career, ComparisonData } from '../types';
import Loader from './common/Loader';
import { BackIcon, LeafIcon, CompareIcon } from './IconComponents';

interface ComparisonPageProps {
  careers: Career[];
  comparisonData: ComparisonData | null;
  onBack: () => void;
}

const ComparisonPage: React.FC<ComparisonPageProps> = ({ careers, comparisonData, onBack }) => {
  if (careers.length < 2) {
    return (
      <div className="flex flex-col items-center justify-center min-h-screen text-center p-4">
        <h2 className="text-2xl font-bold mb-4">Something went wrong</h2>
        <p className="text-gray-600 mb-6">We need two careers to compare.</p>
        <button onClick={onBack} className="flex items-center gap-2 px-6 py-2 bg-violet-500 text-white rounded-lg shadow-md hover:bg-violet-600 transition-colors">
          <BackIcon className="w-5 h-5"/> Go Back
        </button>
      </div>
    );
  }
  
  return (
    <div className="min-h-screen bg-stone-50 p-4 md:p-8">
      <div className="max-w-4xl mx-auto">
        <button onClick={onBack} className="flex items-center gap-2 text-violet-600 font-semibold mb-6 hover:text-violet-800 transition-colors">
          <BackIcon className="w-5 h-5" />
          Back to Results
        </button>

        <header className="text-center mb-10">
            <CompareIcon className="w-12 h-12 text-violet-500 mx-auto mb-3" />
            <h1 className="text-4xl font-bold text-gray-800">Career Head-to-Head</h1>
        </header>

        { !comparisonData ? (
            <div className="text-center">
                <Loader />
                <p className="mt-4 text-gray-600">Comparing careers for you...</p>
            </div>
        ) : (
            <div className="bg-white rounded-2xl shadow-lg overflow-hidden">
                <table className="w-full text-left">
                    <thead>
                        <tr className="bg-gray-100">
                            <th className="p-4 md:p-6 text-lg font-bold text-gray-700 w-1/3">Metric</th>
                            <th className="p-4 md:p-6 text-lg font-bold text-violet-700 w-1/3">{careers[0].name}</th>
                            <th className="p-4 md:p-6 text-lg font-bold text-emerald-700 w-1/3">{careers[1].name}</th>
                        </tr>
                    </thead>
                    <tbody>
                        {comparisonData.comparison.map((metric, index) => (
                            <tr key={metric.name} className={`border-t border-gray-200 ${index % 2 === 0 ? 'bg-white' : 'bg-stone-50'}`}>
                                <td className="p-4 md:p-6 font-semibold text-gray-600">{metric.name}</td>
                                <td className="p-4 md:p-6 text-gray-800">{metric.career1Value}</td>
                                <td className="p-4 md:p-6 text-gray-800">{metric.career2Value}</td>
                            </tr>
                        ))}
                    </tbody>
                </table>
            </div>
        )}
      </div>
    </div>
  );
};

export default ComparisonPage;
