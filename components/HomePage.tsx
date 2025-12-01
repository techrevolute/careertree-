
import React, { useState } from 'react';
import { Stream, Interest } from '../types';
import { LeafIcon, ScienceIcon, CommerceIcon, ArtsIcon, ArrowRight } from './IconComponents';

interface HomePageProps {
  onContinue: (stream: Stream, interest: Interest) => void;
  onExplore: () => void;
}

const streams = [
    { id: Stream.Science, label: 'Science', icon: ScienceIcon },
    { id: Stream.Commerce, label: 'Commerce', icon: CommerceIcon },
    { id: Stream.Arts, label: 'Arts', icon: ArtsIcon },
    { id: Stream.Other, label: 'Other', icon: LeafIcon },
];

const interests = Object.values(Interest);

const HomePage: React.FC<HomePageProps> = ({ onContinue, onExplore }) => {
    const [selectedStream, setSelectedStream] = useState<Stream | null>(null);
    const [selectedInterest, setSelectedInterest] = useState<Interest | null>(null);

    const canContinue = selectedStream && selectedInterest;

    return (
        <div className="flex flex-col items-center justify-center min-h-screen bg-gradient-to-br from-violet-50 to-rose-50 p-6 text-center">
            <div className="max-w-3xl animate-fade-in-up w-full">
                <div className="flex justify-center items-center gap-4 mb-4">
                    <LeafIcon className="w-14 h-14 text-emerald-500" />
                    <h1 className="text-4xl md:text-5xl font-bold text-gray-800 tracking-tight">
                        CareerTree+
                    </h1>
                </div>
                <p className="text-lg md:text-xl text-gray-600 mb-8 max-w-xl mx-auto">
                    Let's find the perfect career for you! Start by telling us a bit about yourself.
                </p>

                <div className="bg-white p-8 rounded-2xl shadow-lg w-full text-left space-y-8">
                    {/* Stream Selection */}
                    <div>
                        <h2 className="text-xl font-bold text-gray-700 mb-4">1. What's your academic stream?</h2>
                        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                            {streams.map((stream) => (
                                <button
                                    key={stream.id}
                                    onClick={() => setSelectedStream(stream.id)}
                                    className={`p-4 rounded-xl border-2 transition-all duration-200 flex flex-col items-center gap-2 ${selectedStream === stream.id ? 'bg-violet-100 border-violet-500' : 'bg-gray-50 border-gray-200 hover:border-violet-300'}`}
                                >
                                    <stream.icon className="w-8 h-8 text-violet-500" />
                                    <span className="font-semibold text-gray-800">{stream.label}</span>
                                </button>
                            ))}
                        </div>
                    </div>

                    {/* Interest Selection */}
                    <div>
                        <h2 className="text-xl font-bold text-gray-700 mb-4">2. What are you passionate about?</h2>
                        <div className="flex flex-wrap gap-3 justify-center">
                            {interests.map((interest) => (
                                <button
                                    key={interest}
                                    onClick={() => setSelectedInterest(interest)}
                                    className={`px-4 py-2 rounded-full font-semibold transition-all duration-200 border-2 ${selectedInterest === interest ? 'bg-rose-400 text-white border-rose-400' : 'bg-white text-gray-700 border-gray-200 hover:border-rose-300'}`}
                                >
                                    {interest}
                                </button>
                            ))}
                        </div>
                    </div>
                </div>

                <div className="mt-8">
                     <button
                        onClick={() => canContinue && onContinue(selectedStream!, selectedInterest!)}
                        disabled={!canContinue}
                        className="w-full md:w-auto bg-emerald-500 text-white font-bold py-4 px-10 rounded-full shadow-lg hover:bg-emerald-600 transform hover:scale-105 transition-all duration-300 ease-in-out text-lg disabled:bg-gray-300 disabled:transform-none disabled:shadow-none flex items-center justify-center gap-2"
                    >
                        Take the Quiz <ArrowRight className="w-6 h-6" />
                    </button>
                    <p className="text-gray-500 mt-4">or</p>
                    <button
                        onClick={onExplore}
                        className="mt-2 text-violet-600 font-semibold hover:underline"
                    >
                        Explore Careers Directly
                    </button>
                </div>
            </div>
        </div>
    );
};

export default HomePage;
