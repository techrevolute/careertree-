import React, { useState, useEffect } from 'react';
import { Career, PathMapData, Leader } from '../types';
import Loader from './common/Loader';
import { BackIcon, CheckCircleIcon, LeafIcon, PathIcon, ExamIcon, SkillIcon } from './IconComponents';
import { getInspirationalLeaders } from '../services/geminiService';
import LeadersCarousel from './LeadersCarousel';

interface PathMapPageProps {
  career: Pick<Career, 'name'> | null;
  pathData: PathMapData | null;
  onBack: () => void;
}

const PathMapPage: React.FC<PathMapPageProps> = ({ career, pathData, onBack }) => {
  const [leaders, setLeaders] = useState<Leader[]>([]);
  const [isLoadingLeaders, setIsLoadingLeaders] = useState(false);

  useEffect(() => {
    if (career?.name) {
      setIsLoadingLeaders(true);
      getInspirationalLeaders(career.name)
        .then(setLeaders)
        .finally(() => setIsLoadingLeaders(false));
    }
  }, [career?.name]);

  if (!career) {
    return (
      <div className="flex flex-col items-center justify-center min-h-screen text-center p-4">
        <h2 className="text-2xl font-bold mb-4">No career selected</h2>
        <p className="text-gray-600 mb-6">Please go back and select a career to see its path.</p>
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
            <LeafIcon className="w-12 h-12 text-emerald-500 mx-auto mb-3" />
            <h1 className="text-4xl font-bold text-gray-800">Your Path to Becoming a {career.name}</h1>
        </header>

        {!pathData ? (
            <div className="text-center">
                <Loader />
                <p className="mt-4 text-gray-600">Building your custom roadmap...</p>
            </div>
        ) : (
            <div className="space-y-8">
                <div className="p-6 bg-white rounded-2xl shadow-lg">
                    <p className="text-gray-700">{pathData.description}</p>
                </div>

                <div className="p-6 bg-white rounded-2xl shadow-lg">
                    <h2 className="text-2xl font-bold text-gray-800 mb-4">Initial Study Path</h2>
                    <p className="text-gray-600">{pathData.studyPath}</p>
                </div>

                <div className="p-6 bg-white rounded-2xl shadow-lg">
                    <h2 className="text-2xl font-bold text-gray-800 mb-4">Typical Career Flow</h2>
                    <div className="flex items-center justify-center space-x-2 md:space-x-4">
                        {pathData.careerFlow.map((flow, index) => (
                           <React.Fragment key={flow}>
                             <div className="text-center">
                                 <div className="w-16 h-16 md:w-20 md:h-20 bg-emerald-100 rounded-full flex items-center justify-center mb-2">
                                     <PathIcon className="w-8 h-8 text-emerald-600" />
                                 </div>
                                 <span className="text-xs md:text-sm font-semibold text-gray-700">{flow}</span>
                             </div>
                             {index < pathData.careerFlow.length - 1 && <div className="flex-1 h-1 bg-emerald-200 rounded-full"></div>}
                           </React.Fragment>
                        ))}
                    </div>
                </div>

                {(isLoadingLeaders || leaders.length > 0) && (
                    <LeadersCarousel leaders={leaders} />
                )}

                <div>
                    <h2 className="text-3xl font-bold text-center my-8 text-gray-800">Your Step-by-Step Roadmap</h2>
                    <div className="relative pl-8 border-l-4 border-emerald-200">
                        {pathData.path.map((step) => (
                            <div key={step.step} className="mb-12">
                                <div className="absolute -left-[1.8rem] w-14 h-14 bg-emerald-500 text-white rounded-full flex items-center justify-center font-bold text-2xl shadow-md">
                                    {step.step}
                                </div>
                                <div className="ml-6 bg-white p-6 rounded-2xl shadow-lg">
                                    <h3 className="text-2xl font-bold text-emerald-700 mb-2">{step.title}</h3>
                                    <p className="text-gray-600 mb-6">{step.description}</p>
                                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                                        <div>
                                            <h4 className="font-bold text-gray-700 mb-3 flex items-center gap-2"><ExamIcon className="w-5 h-5 text-violet-500" />Exams to Target</h4>
                                            <div className="space-y-2">
                                                {step.exams.length > 0 ? step.exams.map(item => (
                                                    <div key={item} className="flex items-start gap-2">
                                                        <CheckCircleIcon className="w-5 h-5 text-emerald-500 mt-0.5 flex-shrink-0" />
                                                        <span className="text-gray-700 text-sm">{item}</span>
                                                    </div>
                                                )) : <p className="text-gray-500 text-sm">None specified.</p>}
                                            </div>
                                        </div>
                                        <div>
                                            <h4 className="font-bold text-gray-700 mb-3 flex items-center gap-2"><SkillIcon className="w-5 h-5 text-rose-500" />Skills to Build</h4>
                                            <div className="space-y-2">
                                                 {step.skills.length > 0 ? step.skills.map(item => (
                                                    <div key={item} className="flex items-start gap-2">
                                                        <CheckCircleIcon className="w-5 h-5 text-emerald-500 mt-0.5 flex-shrink-0" />
                                                        <span className="text-gray-700 text-sm">{item}</span>
                                                    </div>
                                                )) : <p className="text-gray-500 text-sm">None specified.</p>}
                                            </div>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            </div>
        )}
      </div>
    </div>
  );
};

export default PathMapPage;
