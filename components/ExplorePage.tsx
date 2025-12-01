import React, { useState, useMemo } from 'react';
import { careerExplorerData } from '../data/careerExplorerData';
import { Career, ExplorerCareer, Stream, Interest } from '../types';
import { BackIcon, LeafIcon, PathIcon, SalaryIcon } from './IconComponents';

interface ExplorePageProps {
  onBack: () => void;
  onViewPath: (career: Pick<Career, 'name'>) => void;
}

const allStreams = Object.values(Stream);
const allInterests = Object.values(Interest);
const salaryRanges = [
  { label: '< ₹5 LPA', value: '0-5' },
  { label: '₹5-10 LPA', value: '5-10' },
  { label: '₹10-20 LPA', value: '10-20' },
  { label: '₹20+ LPA', value: '20-infinity' },
];


const ExplorePage: React.FC<ExplorePageProps> = ({ onBack, onViewPath }) => {
    const [searchTerm, setSearchTerm] = useState('');
    const [selectedStreams, setSelectedStreams] = useState<Stream[]>([]);
    const [selectedInterests, setSelectedInterests] = useState<Interest[]>([]);
    const [selectedSalary, setSelectedSalary] = useState<string | null>(null);

    const handleStreamToggle = (stream: Stream) => {
        setSelectedStreams(prev =>
            prev.includes(stream) ? prev.filter(s => s !== stream) : [...prev, stream]
        );
    };

    const handleInterestToggle = (interest: Interest) => {
        setSelectedInterests(prev =>
            prev.includes(interest) ? prev.filter(i => i !== interest) : [...prev, interest]
        );
    };

    const handleSalaryToggle = (salaryValue: string) => {
        setSelectedSalary(prev => (prev === salaryValue ? null : salaryValue));
    };

    const filteredCareers = useMemo(() => {
        // Helper function to parse '₹X - Y LPA' or '₹X+ LPA' string
        const parseSalary = (salaryStr: string): [number, number] => {
            if (!salaryStr) return [0, 0];
            const cleaned = salaryStr.replace(/₹|LPA|\s/g, '');
            if (cleaned.includes('+')) {
                return [parseInt(cleaned, 10), Infinity];
            }
            const parts = cleaned.split('-');
            if (parts.length === 2) {
                const min = parseInt(parts[0], 10);
                const max = parseInt(parts[1], 10);
                return [isNaN(min) ? 0 : min, isNaN(max) ? 0 : max];
            }
            return [0, 0];
        };

        return careerExplorerData.filter(career => {
            const matchesSearch = career.name.toLowerCase().includes(searchTerm.toLowerCase());
            const matchesStream = selectedStreams.length === 0 || career.stream.some(s => selectedStreams.includes(s));
            const matchesInterest = selectedInterests.length === 0 || career.interest.some(i => selectedInterests.includes(i));
            
            const matchesSalary = (() => {
                if (!selectedSalary) return true;

                const [filterMin, filterMax] = (() => {
                    if (selectedSalary === '0-5') return [0, 5];
                    if (selectedSalary === '5-10') return [5, 10];
                    if (selectedSalary === '10-20') return [10, 20];
                    if (selectedSalary === '20-infinity') return [20, Infinity];
                    return [0, Infinity];
                })();

                const [careerMin, careerMax] = parseSalary(career.salaryRangeInLakhs);

                // Check for overlap: careerMin <= filterMax AND careerMax >= filterMin
                return careerMin <= filterMax && careerMax >= filterMin;
            })();

            return matchesSearch && matchesStream && matchesInterest && matchesSalary;
        });
    }, [searchTerm, selectedStreams, selectedInterests, selectedSalary]);

    return (
        <div className="min-h-screen bg-stone-50 p-4 md:p-8">
            <div className="max-w-7xl mx-auto">
                <button onClick={onBack} className="flex items-center gap-2 text-violet-600 font-semibold mb-6 hover:text-violet-800 transition-colors">
                    <BackIcon className="w-5 h-5" />
                    Back to Home
                </button>
                <header className="text-center mb-10">
                    <LeafIcon className="w-12 h-12 text-emerald-500 mx-auto mb-3" />
                    <h1 className="text-4xl font-bold text-gray-800">Explore Career Paths</h1>
                    <p className="text-lg text-gray-600 mt-2">Discover various professions available in India.</p>
                </header>

                <div className="sticky top-4 bg-white/80 backdrop-blur-sm p-4 rounded-2xl shadow-lg z-10 mb-8">
                    <input
                        type="text"
                        placeholder="Search for a career (e.g., Doctor, Designer)"
                        value={searchTerm}
                        onChange={(e) => setSearchTerm(e.target.value)}
                        className="w-full p-4 border border-gray-300 rounded-xl text-lg focus:ring-2 focus:ring-violet-400"
                    />
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mt-4">
                        <div>
                            <h3 className="font-semibold text-gray-600 mb-2">Filter by Stream:</h3>
                            <div className="flex flex-wrap gap-2">
                                {allStreams.map(s => (
                                    <button key={s} onClick={() => handleStreamToggle(s)} className={`px-3 py-1 rounded-full text-sm font-semibold border-2 ${selectedStreams.includes(s) ? 'bg-violet-500 text-white border-violet-500' : 'bg-white text-gray-700 border-gray-200'}`}>
                                        {s}
                                    </button>
                                ))}
                            </div>
                        </div>
                         <div>
                            <h3 className="font-semibold text-gray-600 mb-2">Filter by Interest:</h3>
                            <div className="flex flex-wrap gap-2">
                                {allInterests.map(i => (
                                    <button key={i} onClick={() => handleInterestToggle(i)} className={`px-3 py-1 rounded-full text-sm font-semibold border-2 ${selectedInterests.includes(i) ? 'bg-rose-400 text-white border-rose-400' : 'bg-white text-gray-700 border-gray-200'}`}>
                                        {i}
                                    </button>
                                ))}
                            </div>
                        </div>
                        <div>
                            <h3 className="font-semibold text-gray-600 mb-2">Filter by Salary (LPA):</h3>
                            <div className="flex flex-wrap gap-2">
                                {salaryRanges.map(range => (
                                    <button key={range.value} onClick={() => handleSalaryToggle(range.value)} className={`px-3 py-1 rounded-full text-sm font-semibold border-2 ${selectedSalary === range.value ? 'bg-emerald-500 text-white border-emerald-500' : 'bg-white text-gray-700 border-gray-200'}`}>
                                        {range.label}
                                    </button>
                                ))}
                            </div>
                        </div>
                    </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
                    {filteredCareers.map(career => (
                        <div key={career.name} className="bg-white rounded-2xl shadow-lg p-6 flex flex-col transition-all duration-300 hover:shadow-xl hover:-translate-y-1">
                            <h3 className="text-xl font-bold text-gray-800 mb-2">{career.name}</h3>
                            <p className="text-gray-600 text-sm mb-4 flex-grow">{career.description}</p>
                            <div className="flex items-center gap-2 mb-4 text-sm font-medium text-gray-600">
                                <SalaryIcon className="w-5 h-5 text-emerald-500"/>
                                <span>{career.salaryRangeInLakhs}</span>
                            </div>
                             <div className="space-y-3 mb-4">
                                <div>
                                    <h4 className="text-xs font-bold text-gray-500 uppercase tracking-wider mb-1.5">Stream</h4>
                                    <div className="flex flex-wrap gap-2">
                                        {career.stream.map(s => <span key={s} className="bg-violet-100 text-violet-800 text-xs font-medium px-2.5 py-1 rounded-full">{s}</span>)}
                                    </div>
                                </div>
                                <div>
                                    <h4 className="text-xs font-bold text-gray-500 uppercase tracking-wider mb-1.5">Interest</h4>
                                    <div className="flex flex-wrap gap-2">
                                        {career.interest.map(i => <span key={i} className="bg-rose-100 text-rose-800 text-xs font-medium px-2.5 py-1 rounded-full">{i}</span>)}
                                    </div>
                                </div>
                            </div>
                            <button onClick={() => onViewPath({ name: career.name })} className="mt-auto w-full flex items-center justify-center gap-2 text-sm font-medium text-white bg-emerald-500 hover:bg-emerald-600 py-2 px-4 rounded-lg">
                                <PathIcon className="w-5 h-5" />
                                View Path
                            </button>
                        </div>
                    ))}
                    {filteredCareers.length === 0 && (
                        <div className="md:col-span-2 lg:col-span-3 xl:col-span-4 text-center py-12">
                            <p className="text-gray-500">No careers match your filters. Try removing some to see more results!</p>
                        </div>
                    )}
                </div>
            </div>
        </div>
    );
};

export default ExplorePage;