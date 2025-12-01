import React, { useState, useMemo } from 'react';
import { BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer, Cell } from 'recharts';
import { Career, JournalEntry, MatchStrength, RIASEC, RIASECScores, RIASEC_MAP } from '../types';
import { RIASEC_CHART_COLORS } from '../constants';
import { LeafIcon, CompareIcon, PathIcon, StrongMatchIcon, NeutralMatchIcon, MisfitMatchIcon, SalaryIcon, InspireIcon, BackIcon } from './IconComponents';
import Loader from './common/Loader';
import { getInspiration } from '../services/geminiService';
import MyProgressDiary from './MyProgressDiary';


const MatchStrengthIndicator: React.FC<{ strength: MatchStrength }> = ({ strength }) => {
    switch (strength) {
        case 'Strong Match':
            return <div className="flex items-center gap-1 text-emerald-600 font-semibold"><StrongMatchIcon className="w-5 h-5" /> Strong Match</div>;
        case 'Neutral Fit':
            return <div className="flex items-center gap-1 text-sky-600 font-semibold"><NeutralMatchIcon className="w-5 h-5" /> Neutral Fit</div>;
        case 'Poor Fit':
            return <div className="flex items-center gap-1 text-rose-600 font-semibold"><MisfitMatchIcon className="w-5 h-5" /> Poor Fit</div>;
        default:
            return null;
    }
};

const InspireMeModal: React.FC<{onClose: () => void, text: string, isLoading: boolean}> = ({ onClose, text, isLoading }) => (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center p-4 z-50 animate-fade-in">
        <div className="bg-white rounded-2xl shadow-2xl max-w-md w-full p-6 text-center relative transform transition-all animate-fade-in-up">
            <button onClick={onClose} className="absolute top-3 right-3 text-gray-400 hover:text-gray-600">
                <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" /></svg>
            </button>
            <InspireIcon className="w-12 h-12 text-yellow-400 mx-auto mb-4" />
            <h2 className="text-2xl font-bold text-gray-800 mb-4">A Spark of Inspiration</h2>
            {isLoading ? <Loader /> : <p className="text-gray-600 text-lg">"{text}"</p>}
        </div>
    </div>
);

interface ResultsPageProps {
  scores: RIASECScores | null;
  careers: Career[];
  onCompare: (careers: Career[]) => void;
  onViewPath: (career: Career) => void;
  onRestart: () => void;
  isLoading: boolean;
  error: string | null;
  journalEntries: JournalEntry[];
  onSaveJournalEntry: (text: string) => void;
}

const ResultsPage: React.FC<ResultsPageProps> = ({ scores, careers, onCompare, onViewPath, onRestart, isLoading, error, journalEntries, onSaveJournalEntry }) => {
  const [selectedForCompare, setSelectedForCompare] = useState<Career[]>([]);
  const [isInspireModalOpen, setIsInspireModalOpen] = useState(false);
  const [inspirationText, setInspirationText] = useState("");
  const [isFetchingInspiration, setIsFetchingInspiration] = useState(false);

  const handleSelectForCompare = (career: Career) => {
    setSelectedForCompare(prev => {
      if (prev.find(c => c.name === career.name)) {
        return prev.filter(c => c.name !== career.name);
      }
      if (prev.length < 2) {
        return [...prev, career];
      }
      return [prev[1], career];
    });
  };

  const handleInspireMe = async () => {
    setIsInspireModalOpen(true);
    setIsFetchingInspiration(true);
    try {
        const text = await getInspiration();
        setInspirationText(text);
    } catch (e) {
        setInspirationText("The best way to predict the future is to create it. Keep going!");
    } finally {
        setIsFetchingInspiration(false);
    }
  }
  
  const chartData = useMemo(() => scores ? Object.entries(scores).map(([name, value]) => ({ name: RIASEC_MAP[name as RIASEC], score: value, shortName: name as RIASEC })) : [], [scores]);

  if (isLoading && careers.length === 0) {
    return (
        <div className="w-full min-h-screen flex flex-col items-center justify-center text-center p-4 bg-stone-50">
            <Loader />
            <h2 className="text-2xl font-bold text-gray-700 mt-6">Discovering your perfect career...</h2>
            <p className="text-gray-500">This might take a moment!</p>
        </div>
    );
  }

  if (error && careers.length === 0) {
     return (
        <div className="w-full min-h-screen flex flex-col items-center justify-center text-center p-4">
            <h2 className="text-2xl font-bold text-red-500 mb-4">Oops! An error occurred.</h2>
            <p className="text-gray-600 mb-6 max-w-md">{error}</p>
            <button onClick={onRestart} className="flex items-center gap-2 px-6 py-2 bg-rose-500 text-white rounded-lg shadow-md hover:bg-rose-600 transition-colors">
                <BackIcon className="w-5 h-5" />
                Start Over
            </button>
        </div>
    );
  }

  return (
    <>
    {isInspireModalOpen && <InspireMeModal onClose={() => setIsInspireModalOpen(false)} text={inspirationText} isLoading={isFetchingInspiration} />}
    <div className="min-h-screen bg-gradient-to-b from-stone-50 to-gray-100 p-4 md:p-8 animate-fade-in">
      <div className="max-w-7xl mx-auto">
        <header className="text-center mb-10">
            <div className="flex justify-center items-center gap-3 mb-2">
                <LeafIcon className="w-10 h-10 text-emerald-500" />
                <h1 className="text-4xl font-bold text-gray-800">Your Career Profile</h1>
            </div>
            <p className="text-lg text-gray-600">Here's what we discovered. Explore your potential paths in India!</p>
        </header>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 mb-10">
            <div className="lg:col-span-1 bg-white p-6 rounded-2xl shadow-lg">
                <h2 className="text-2xl font-bold text-gray-700 mb-4">Your Personality Type</h2>
                <div style={{ width: '100%', height: 300 }}>
                    <ResponsiveContainer>
                        <BarChart data={chartData} layout="vertical" margin={{ top: 5, right: 20, left: 20, bottom: 5 }}>
                            <XAxis type="number" hide />
                            <YAxis dataKey="name" type="category" axisLine={false} tickLine={false} tick={{ fill: '#4b5563', fontWeight: 500 }} width={110} />
                            <Tooltip cursor={{fill: 'rgba(230,230,230,0.5)'}} contentStyle={{backgroundColor: '#fff', borderRadius: '10px', border: '1px solid #ddd'}}/>
                            <Bar dataKey="score" barSize={25} radius={[0, 10, 10, 0]}>
                                {chartData.map((entry) => (
                                    <Cell key={`cell-${entry.name}`} fill={RIASEC_CHART_COLORS[entry.shortName]} />
                                ))}
                            </Bar>
                        </BarChart>
                    </ResponsiveContainer>
                </div>
            </div>
            <div className="lg:col-span-2 bg-white p-6 rounded-2xl shadow-lg flex flex-col items-center justify-center text-center">
                 <div className="grid grid-cols-1 md:grid-cols-2 gap-6 w-full h-full">
                    <div className="flex flex-col items-center justify-center p-4">
                        <CompareIcon className="w-12 h-12 text-violet-400 mb-3" />
                        <h2 className="text-2xl font-bold text-gray-700 mb-2">Compare Careers</h2>
                        <p className="text-gray-600 mb-4 flex-grow">Select two careers to see a side-by-side comparison.</p>
                        <button 
                            onClick={() => onCompare(selectedForCompare)} 
                            disabled={selectedForCompare.length !== 2}
                            className="bg-violet-500 text-white font-bold py-3 px-8 rounded-full shadow-lg transition-all duration-300 disabled:bg-gray-300 disabled:cursor-not-allowed hover:bg-violet-600 w-full"
                        >
                            Compare ({selectedForCompare.length}/2)
                        </button>
                    </div>
                    <div className="flex flex-col items-center justify-center p-4 border-t md:border-t-0 md:border-l border-gray-200">
                        <InspireIcon className="w-12 h-12 text-yellow-400 mb-3" />
                         <h2 className="text-2xl font-bold text-gray-700 mb-2">Daily Motivation</h2>
                         <p className="text-gray-600 mb-4 flex-grow">Get a little dose of motivation for your journey ahead.</p>
                         <button onClick={handleInspireMe} className="bg-yellow-400 text-white font-bold py-3 px-8 rounded-full shadow-lg transition-all duration-300 hover:bg-yellow-500 w-full">
                            Inspire Me ✨
                         </button>
                    </div>
                 </div>
            </div>
        </div>

        <div>
            <h2 className="text-3xl font-bold text-gray-800 mb-6 text-center lg:text-left">Top Career Matches For You</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6">
                {careers.map((career, index) => (
                    <div 
                        key={career.name} 
                        className="bg-white rounded-2xl shadow-lg p-6 flex flex-col transition-all duration-300 hover:shadow-xl hover:-translate-y-1 animate-fade-in"
                        style={{ animationDelay: `${index * 150}ms`}}
                    >
                        <div className="flex-grow">
                            <div className="flex justify-between items-start mb-2">
                                <h3 className="text-xl font-bold text-gray-800 pr-2">{career.name}</h3>
                                <div className="text-sm"><MatchStrengthIndicator strength={career.matchStrength} /></div>
                            </div>
                            <div className="flex items-center gap-2 mb-3 text-sm font-medium text-gray-600">
                                <SalaryIcon className="w-5 h-5 text-emerald-500"/>
                                <span>{career.salaryRangeInLakhs}</span>
                            </div>
                             <div className="flex items-center gap-2 mb-4 text-sm font-medium text-gray-600">
                                <PathIcon className="w-5 h-5 text-sky-500"/>
                                <span>{career.growthScope}</span>
                            </div>
                            
                            <p className="text-gray-600 text-sm mb-4">{career.description}</p>
                            
                            <div className="bg-yellow-50 p-3 rounded-lg mb-4">
                                <h4 className="font-semibold text-yellow-800 text-sm">🤔 Why This Career?</h4>
                                <p className="text-yellow-700 text-sm italic">"{career.whyThisCareer}"</p>
                            </div>

                            <div className="mb-4">
                                <h4 className="font-semibold text-gray-700 mb-2 text-sm">Key Skills:</h4>
                                <div className="flex flex-wrap gap-2">
                                    {career.keySkills.map(skill => <span key={skill} className="bg-gray-100 text-gray-700 text-xs font-medium px-2.5 py-1 rounded-full">{skill}</span>)}
                                </div>
                            </div>
                        </div>

                        <div className="mt-auto border-t pt-4 flex justify-between items-center gap-2">
                            <label className="flex items-center gap-2 cursor-pointer text-sm font-medium text-violet-600 hover:text-violet-800">
                                <input 
                                    type="checkbox" 
                                    checked={!!selectedForCompare.find(c => c.name === career.name)} 
                                    onChange={() => handleSelectForCompare(career)}
                                    className="h-5 w-5 rounded text-violet-600 focus:ring-violet-500 border-gray-300"
                                />
                                Select to Compare
                            </label>
                            <button onClick={() => onViewPath(career)} className="flex items-center gap-2 text-sm font-medium text-emerald-600 hover:text-emerald-800">
                                <PathIcon className="w-5 h-5" />
                                View Path
                            </button>
                        </div>
                    </div>
                ))}
            </div>
        </div>
        <MyProgressDiary entries={journalEntries} onSave={onSaveJournalEntry} />
        <div className="mt-12 text-center">
            <button onClick={onRestart} className="bg-rose-400 text-white font-bold py-2 px-6 rounded-full shadow-md hover:bg-rose-500 transition-colors">
                Start Over
            </button>
        </div>
      </div>
    </div>
    </>
  );
};

export default ResultsPage;
